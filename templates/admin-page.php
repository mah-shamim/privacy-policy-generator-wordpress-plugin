<div class="wrap">
    <h1>Privacy Policy Generator Settings</h1>
    
    <?php
    // Show settings updated message
    if (isset($_GET['settings-updated'])) {
        echo '<div class="updated"><p>Settings saved successfully!</p></div>';
    }
    // Retrieve all settings as an array, use defaults if not set
    $ppg_settings = get_option('ppg_settings');
    if (!is_array($ppg_settings)) {
        $ppg_settings = array();
    }
    $website_name = isset($ppg_settings['website_name']) ? $ppg_settings['website_name'] : '';
    $website_link = isset($ppg_settings['website_link']) ? $ppg_settings['website_link'] : '';
    $show_attr = isset($ppg_settings['show_attribution']) ? $ppg_settings['show_attribution'] : '';
    ?>

    <form method="post" action="options.php">
        <?php
        settings_fields('ppg_settings');
        do_settings_sections('ppg_settings');
        ?>
        
        <table class="form-table">
            <tr>
                <th scope="row">
                    <label for="ppg_website_name">Website Name</label>
                </th>
                <td>
                    <input type="text" id="ppg_website_name" name="ppg_settings[website_name]" value="<?php echo esc_attr($website_name); ?>" class="regular-text">
                    <p class="description">e.g., "HAQUE IT SOLUTION"</p>
                </td>
            </tr>
            <tr>
                <th scope="row">
                    <label for="ppg_website_link">Website Link</label>
                </th>
                <td>
                    <input type="url" id="ppg_website_link" name="ppg_settings[website_link]" value="<?php echo esc_attr($website_link); ?>" class="regular-text">
                    <p class="description">e.g., "https://HAQUE IT SOLUTION.com"</p>
                </td>
            </tr>
            <tr>
                <th scope="row" colspan="2">
                    <?php
                    $attr_html = "<p>This Privacy Policy has been created with the help of the <a href='" . esc_attr($website_link) . "' target='_blank'>" . esc_html($website_name) . "</a></p>";
                    ?>
                    <label>
                        <input type="checkbox" id="ppg_show_attribution" name="ppg_settings[show_attribution]" value="1" <?php checked($show_attr, '1'); ?>>
                        Show the following attribution in the generated policy:<br>
                        <span style="display:inline-block;margin-top:5px;"><?php echo $attr_html; ?></span>
                    </label>
                </th>
            </tr>
        </table>
        
        <?php submit_button('Save Settings'); ?>
    </form>

    <div class="ppg-shortcode-info" style="margin-top: 2rem; padding: 1rem; background: #fff; border-left: 4px solid #46b450;">
        <h3>User Guide: How to Use the Privacy Policy Generator Plugin</h3>
        <ol>
            <li><strong>Insert the Form:</strong> Add the shortcode <code>[privacy-policy-form]</code> to any page or post where you want the privacy policy generator form to appear.</li>
            <li><strong>Fill Out the Form:</strong> Users will be guided through a multi-step form to select the policy type (Website or App), enter relevant details, choose data collection practices, and provide contact information.</li>
            <li><strong>Generate Policy:</strong> After completing all steps, the plugin will generate a privacy policy tailored to the entered information.</li>
            <li><strong>Download or Copy:</strong> Users can download the generated policy as a PDF or copy the text for use on their site or app.</li>
            <li><strong>Support:</strong> For support, see the developer contact below.</li>
        </ol>
    </div>

    <div class="ppg-developer-info">
        <h3>Developer Information</h3>
        <p>Contact for Support: <a href="mailto:mah.shamim@gmail.com">mah.shamim@gmail.com</a></p>
        <p>Developed by HAQUE IT SOLUTION</p>
    </div>
</div>
