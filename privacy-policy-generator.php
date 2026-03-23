<?php
/*
Plugin Name: Privacy Policy Generator
Description: A multi-step form to generate privacy policies for websites and apps
Version: 1.0.0
Author: MD ARIFUL HAQUE - HAQUE IT SOLUTION
Author URI: mailto:mah.shamim@gmail.com
*/

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Plugin class
class Privacy_Policy_Generator {
    public function __construct() {
        // Register activation hook
        register_activation_hook(__FILE__, array($this, 'activate_plugin'));
        
        // Add menu item
        add_action('admin_menu', array($this, 'add_admin_menu'));
        
        // Register settings
        add_action('admin_init', array($this, 'register_settings'));
        
        // Register shortcode
        add_shortcode('privacy-policy-form', array($this, 'render_form'));
        
        // Enqueue scripts and styles
        add_action('wp_enqueue_scripts', array($this, 'enqueue_scripts'));
        add_action('admin_enqueue_scripts', array($this, 'enqueue_admin_scripts'));

        // Register AJAX handlers
        add_action('wp_ajax_ppg_save_step', array($this, 'handle_form_step'));
        add_action('wp_ajax_nopriv_ppg_save_step', array($this, 'handle_form_step'));
    }

    public function activate_plugin() {
        // Activation code here
        // Set default options if they don't exist
        if (!get_option('ppg_settings')) {
            update_option('ppg_settings', array(
                'company_name' => '',
                'contact_email' => '',
                'company_address' => ''
            ));
        }
    }

    public function add_admin_menu() {
        add_menu_page(
            'Privacy Policy Generator', 
            'Privacy Generator', 
            'manage_options', 
            'privacy-policy-generator', 
            array($this, 'render_admin_page'),
            'dashicons-shield'
        );
    }

    public function enqueue_scripts() {
        // Enqueue Select2
        wp_enqueue_style('select2', 'https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css');
        wp_enqueue_script('select2', 'https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js', array('jquery'), '4.1.0', true);

        // Plugin styles and scripts
        wp_enqueue_style('ppg-styles', plugins_url('assets/css/style.css', __FILE__));
        wp_enqueue_script('ppg-states', plugins_url('assets/js/states.js', __FILE__), array(), '1.0.0', true);
        wp_enqueue_script('ppg-countries-states', plugins_url('assets/js/countries-states.js', __FILE__), array(), '1.0.0', true);
        wp_enqueue_script('ppg-script', plugins_url('assets/js/script.js', __FILE__), array('jquery', 'select2', 'ppg-states', 'ppg-countries-states'), '1.0.0', true);
        
        $ppg_settings = get_option('ppg_settings');
        if (!is_array($ppg_settings)) { $ppg_settings = array(); }
        wp_localize_script('ppg-script', 'ppg_ajax', array(
            'ajax_url' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('ppg_nonce'),
            'settings' => array(
                'company_name'    => $ppg_settings['company_name'] ?? '',
                'contact_email'   => $ppg_settings['contact_email'] ?? '',
                'company_address' => $ppg_settings['company_address'] ?? '',
                'website_name'    => $ppg_settings['website_name'] ?? '',
                'website_link'    => $ppg_settings['website_link'] ?? '',
                'show_attribution'=> $ppg_settings['show_attribution'] ?? ''
            )
        ));
    }

    public function enqueue_admin_scripts($hook) {
        if ($hook != 'toplevel_page_privacy-policy-generator') {
            return;
        }
        wp_enqueue_style('ppg-admin-style', plugin_dir_url(__FILE__) . 'assets/css/admin.css');
        wp_enqueue_script('select2', 'https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js', array('jquery'));
        wp_enqueue_script('ppg-countries-states', plugin_dir_url(__FILE__) . 'assets/js/countries-states.js', array());
        wp_enqueue_script('ppg-admin-script', plugin_dir_url(__FILE__) . 'assets/js/script.js', array('jquery', 'select2', 'ppg-countries-states'));
    }

    public function render_form($atts = array()) {
        // Start output buffering
        ob_start();

        // Include the form template
        include plugin_dir_path(__FILE__) . 'templates/form-step1.php';

        // Return the buffered content
        return ob_get_clean();
    }

    public function render_admin_page() {
        include plugin_dir_path(__FILE__) . 'templates/admin-page.php';
    }

    public function register_settings() {
        register_setting(
            'ppg_settings',
            'ppg_settings',
            array(
                'type' => 'array',
                'sanitize_callback' => array($this, 'sanitize_settings')
            )
        );
    }

    public function sanitize_settings($input) {
        $sanitized = array();
        if (isset($input['company_name'])) {
            $sanitized['company_name'] = sanitize_text_field($input['company_name']);
        }
        if (isset($input['contact_email'])) {
            $sanitized['contact_email'] = sanitize_email($input['contact_email']);
        }
        if (isset($input['company_address'])) {
            $sanitized['company_address'] = sanitize_textarea_field($input['company_address']);
        }
        if (isset($input['website_name'])) {
            $sanitized['website_name'] = sanitize_text_field($input['website_name']);
        }
        if (isset($input['website_link'])) {
            $sanitized['website_link'] = esc_url_raw($input['website_link']);
        }
        $sanitized['show_attribution'] = isset($input['show_attribution']) ? '1' : '';
        return $sanitized;
    }

    public function handle_form_step() {
        // Verify nonce
        if (!isset($_POST['nonce']) || !wp_verify_nonce($_POST['nonce'], 'ppg_nonce')) {
            wp_send_json_error('Invalid nonce');
        }

        $step = isset($_POST['step']) ? intval($_POST['step']) : 1;
        $data = isset($_POST['form_data']) ? $_POST['form_data'] : array();

        // Sanitize the data based on step
        switch ($step) {
            case 1:
                $sanitized_data = array(
                    'policy_type' => sanitize_text_field($data['policy_type'])
                );
                break;

            case 2:
                $sanitized_data = array(
                    'website_url' => esc_url_raw($data['website_url']),
                    'website_name' => sanitize_text_field($data['website_name']),
                    'entity_type' => sanitize_text_field($data['entity_type']),
                    'country' => sanitize_text_field($data['country']),
                    'state' => sanitize_text_field($data['state'])
                );

                // Only include business fields if entity type is business
                if ($data['entity_type'] === 'business') {
                    $sanitized_data['business_name'] = sanitize_text_field($data['business_name']);
                    $sanitized_data['business_address'] = sanitize_text_field($data['business_address']);
                }
                break;

            default:
                wp_send_json_error('Invalid step');
                return;
        }

        // Store in session
        if (!session_id()) {
            session_start();
        }
        $_SESSION['ppg_form_data'] = array_merge($_SESSION['ppg_form_data'] ?? array(), $sanitized_data);

        // Return success response
        wp_send_json_success(array(
            'message' => 'Step ' . $step . ' saved successfully',
            'next_step' => $step + 1
        ));
    }
}

// Initialize the plugin
new Privacy_Policy_Generator();
