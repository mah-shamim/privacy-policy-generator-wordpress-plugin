jQuery(document).ready(function($) {
    // Initialize variables to track form state
    let currentStep = 1;
    let policyType = '';

    // Utility function to scroll to the top of the form container
    function scrollFormToTop() {
        var formContainer = document.getElementById('ppg-form-container');
        if (formContainer) {
            formContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    // Function to show a specific step
    function showStep(step) {
        // Hide all steps
        $('.ppg-step').removeClass('active').hide();
        
        // Show the target step
        $(`#step${step}`).addClass('active').show();
        
        // Update current step
        currentStep = step;
        
        // Update progress bar
        updateProgress(step);

        // Scroll to top of form container
        scrollFormToTop();

        // Special handling for step 2
        if (step === 2) {
            // Show/hide appropriate sections based on policy type
            if (policyType === 'website') {
                $('#website-details').show();
                $('#app-details').hide();
            } else if (policyType === 'app') {
                $('#website-details').hide();
                $('#app-details').show();
            }
        }

        // Special handling for step 3
        if (step === 3 && policyType === 'app') {
            $('#device_permissions').show();
        } else {
            $('#device_permissions').hide();
        }
    }

    // Function to validate step 1
    function validateStep1() {
        const selectedType = $('input[name="policy_type"]:checked').val();
        if (!selectedType) {
            $('#policy_type_error').text('Please select a policy type');
            return false;
        }
        $('#policy_type_error').text('');
        policyType = selectedType;
        return true;
    }

    // Function to validate step 2
    function validateStep2() {
        let isValid = true;
        
        // Clear previous errors
        $('.ppg-error-message').text('');

        // Validate website fields if website policy type
        if (policyType === 'website') {
            const websiteUrl = $('#website_url').val();
            const websiteName = $('#website_name').val();

            if (!websiteUrl) {
                $('#website_url_error').text('Please enter your website URL');
                isValid = false;
            }
            if (!websiteName) {
                $('#website_name_error').text('Please enter your website name');
                isValid = false;
            }
        }

        // Validate app fields if app policy type
        if (policyType === 'app') {
            const appName = $('#app_name').val();
            if (!appName) {
                $('#app_name_error').text('Please enter your app name');
                isValid = false;
            }
        }

        // Validate entity type
        const entityType = $('input[name="entity_type"]:checked').val();
        if (!entityType) {
            $('#entity_type_error').text('Please select an entity type');
            isValid = false;
        }

        // Validate business fields if business type
        if (entityType === 'business') {
            const businessName = $('#business_name').val();
            const businessAddress = $('#business_address').val();

            if (!businessName) {
                $('#business_name_error').text('Please enter your business name');
                isValid = false;
            }
            if (!businessAddress) {
                $('#business_address_error').text('Please enter your business address');
                isValid = false;
            }
        }

        // Validate common fields
        const country = $('#country').val();
        if (!country) {
            $('#country_error').text('Please select your country');
            isValid = false;
        }

        return isValid;
    }

    // Function to validate step 3
    function validateStep3() {
        let isValid = true;
        const collectedData = $('input[name="collected_data[]"]:checked').map(function() {
            return $(this).val();
        }).get();

        if (collectedData.length === 0) {
            isValid = false;
            // Show error message
            if (!$('#collected_data_error').length) {
                $('.ppg-checkbox-group').first().after('<div class="ppg-error-message" id="collected_data_error">Please select at least one type of information you collect</div>');
            }
        } else {
            $('#collected_data_error').remove();
        }

        // Check if "Others" is checked but no text is provided
        if (collectedData.includes('others') && !$('#others_info').val().trim()) {
            isValid = false;
            $('#others_info').addClass('ppg-input-error').focus();
            if (!$('#others_info_error').length) {
                $('#others_info').after('<div class="ppg-error-message" id="others_info_error">Please specify what other information you collect</div>');
            }
        } else {
            $('#others_info').removeClass('ppg-input-error');
            $('#others_info_error').remove();
        }

        return isValid;
    }

    // Handle policy type selection
    $('input[name="policy_type"]').on('change', function() {
        // Store the selected policy type
        policyType = $(this).val();
        // Enable the next button
        $('#step1-next').prop('disabled', false);
    });

    // On page load, keep next button disabled if nothing is selected
    if (!$('input[name="policy_type"]:checked').val()) {
        $('#step1-next').prop('disabled', true);
    }


    // Handle entity type selection
    $('input[name="entity_type"]').on('change', function() {
        const entityType = $(this).val();
        if (entityType === 'business') {
            $('#business_fields').slideDown();
        } else {
            $('#business_fields').slideUp();
        }
    });

    // Event handler for step 1 next button
    $('#step1-next').on('click', function(e) {
        e.preventDefault();
        if (validateStep1()) {
            showStep(2);
        }
    });

    // Event handler for step 2 back button
    $('#step2-prev').on('click', function(e) {
        e.preventDefault();
        showStep(1);
    });

    // Event handler for step 2 next button
    $('#step2-next').on('click', function(e) {
        e.preventDefault();
        if (validateStep2()) {
            showStep(3);
        }
    });

    // Event handler for step 3 next button
    $('#step3-next').on('click', function(e) {
        e.preventDefault();
        if (validateStep3()) {
            showStep(4);
        }
    });

    // Event handler for step 3 back button
    $('#step3-prev').on('click', function(e) {
        e.preventDefault();
        showStep(2);
    });

    // Handle 'Others' checkbox in Step 3
    $('input[name="collected_data[]"][value="others"]').on('change', function() {
        if ($(this).is(':checked')) {
            $('#others_text').slideDown();
            $('#others_info').attr('aria-hidden', 'false').focus();
        } else {
            $('#others_text').slideUp();
            $('#others_info').val('').attr('aria-hidden', 'true');
            $('#others_info_error').text('');
        }
    });

    // On page load, set initial visibility for 'Others' field
    if ($('input[name="collected_data[]"][value="others"]').is(':checked')) {
        $('#others_text').show();
        $('#others_info').attr('aria-hidden', 'false');
    } else {
        $('#others_text').hide();
        $('#others_info').attr('aria-hidden', 'true');
    }


    // Step 4: Show/hide conditional input fields for contact methods
    $('#step4').on('change', 'input[name="contact_methods[]"]', function() {
        // Email
        if ($('#step4 input[name="contact_methods[]"][value="email"]').is(':checked')) {
            $('#email_field').slideDown();
        } else {
            $('#email_field').slideUp();
        }
        // Website
        if ($('#step4 input[name="contact_methods[]"][value="website"]').is(':checked')) {
            $('#website_field').slideDown();
        } else {
            $('#website_field').slideUp();
        }
        // Address
        if ($('#step4 input[name="contact_methods[]"][value="address"]').is(':checked')) {
            $('#address_field').slideDown();
        } else {
            $('#address_field').slideUp();
        }
        // Phone
        if ($('#step4 input[name="contact_methods[]"][value="phone"]').is(':checked')) {
            $('#phone_field').slideDown();
        } else {
            $('#phone_field').slideUp();
        }
    });

    // On page load, trigger change to set initial visibility
    $('#step4 input[name="contact_methods[]"]').trigger('change');

    // Function to update progress bar
    function updateProgress(step) {
        $('.ppg-progress-step').removeClass('active completed');
        
        // Mark previous steps as completed
        for (var i = 1; i < step; i++) {
            $(`.ppg-progress-step:nth-child(${i})`).addClass('completed');
        }
        
        // Mark current step as active
        $(`.ppg-progress-step:nth-child(${step})`).addClass('active');
    }

    // Populate country dropdown
    function populateCountries() {
        const countrySelect = $('#country');
        countries.forEach(country => {
            countrySelect.append(new Option(country.name, country.code));
        });
    }

    // Populate states dropdown based on selected country
    function populateStates(countryCode) {
        const stateSelect = $('#state');
        stateSelect.empty().append(new Option('Select a state', ''));

        if (states[countryCode]) {
            states[countryCode].forEach(state => {
                stateSelect.append(new Option(state.name, state.code));
            });
            stateSelect.prop('disabled', false);
        } else {
            stateSelect.prop('disabled', true);
        }
    }

    // Handle country selection change
    $('#country').on('change', function() {
        const selectedCountry = $(this).val();
        populateStates(selectedCountry);
    });

    // Initialize Select2 for country dropdown
    $('#country').select2({
        placeholder: 'Select a country',
        allowClear: true
    });

    // Initialize Select2 for state dropdown
    $('#state').select2({
        placeholder: 'Select a state',
        allowClear: true
    });

    // Initialize form - populate countries and make step 1 visible
    populateCountries();
    $('.ppg-step').not('#step1').removeClass('active').hide();
    $('#step1').addClass('active').show();
    updateProgress(1);

    // Handle step navigation
    $('#step4-prev').on('click', function() {
        showStep(3);
    });

    // Handle step 4 next button with validation
    $('#step4-next').on('click', function(e) {
        e.preventDefault();
        var hasChecked = false;
        var isValid = false;
        var errorShown = false;
        var errorMsg = '';
        // Remove previous error messages
        $('#step4 .ppg-error-message').text('');
        $('#step4 .ppg-input').removeClass('error');

        $('input[name="contact_methods[]"]').each(function() {
            if ($(this).is(':checked')) {
                hasChecked = true;
                var method = $(this).val();
                var input = $('#' + method + '_field .ppg-input');
                var val = input.val() ? input.val().trim() : '';
                if (!val) {
                    input.addClass('error');
                    $('#' + method + '_field .ppg-error-message').text('This field is required');
                    errorShown = true;
                } else {
                    // Extra validation for email/URL/phone if needed
                    if (method === 'email' && !/^\S+@\S+\.\S+$/.test(val)) {
                        input.addClass('error');
                        $('#' + method + '_field .ppg-error-message').text('Please enter a valid email address');
                        errorShown = true;
                    } else if (method === 'website' && !/^https?:\/\//.test(val)) {
                        input.addClass('error');
                        $('#' + method + '_field .ppg-error-message').text('Please enter a valid URL');
                        errorShown = true;
                    } else if (method === 'phone' && !/^[\d\s\+\-\(\)\.]+$/.test(val)) {
                        input.addClass('error');
                        $('#' + method + '_field .ppg-error-message').text('Please enter a valid phone number');
                        errorShown = true;
                    } else {
                        isValid = true;
                    }
                }
            }
        });

        if (!hasChecked) {
            // Show error above the checkbox group
            if (!$('#step4 .ppg-checkbox-group').prev('.ppg-error-message').length) {
                $('#step4 .ppg-checkbox-group').before('<div class="ppg-error-message" style="margin-bottom:1rem;">Please select at least one contact method.</div>');
            }
            return;
        } else {
            $('#step4 .ppg-checkbox-group').prev('.ppg-error-message').remove();
        }

        if (!isValid || errorShown) {
            return;
        }

        showStep(5);
    }); // close the click handler for #step4-next

    // Handle contact method checkboxes (Step 4)
    $('input[name="contact_methods[]"]').on('change', function() {
        var method = $(this).val();
        var field = $('#' + method + '_field');
        var input = field.find('.ppg-input');
        
        if ($(this).is(':checked')) {
            field.addClass('active').slideDown(300);
            input.prop('required', true);
        } else {
            field.removeClass('active').slideUp(300);
            input.prop('required', false).val('');
            field.find('.ppg-error-message').text('');
            input.removeClass('error');
        }
    });

    // On page load, set initial visibility for contact method fields
    $('input[name="contact_methods[]"]').each(function() {
        var method = $(this).val();
        var field = $('#' + method + '_field');
        var input = field.find('.ppg-input');
        if ($(this).is(':checked')) {
            field.addClass('active').show();
            input.prop('required', true);
        } else {
            field.removeClass('active').hide();
            input.prop('required', false).val('');
            field.find('.ppg-error-message').text('');
            input.removeClass('error');
        }
    });


    $('#step4-next').on('click', function() {
        showStep(5);
    });

    $('#step5-prev').on('click', function() {
        showStep(4);
    });

    // Handle country and state selection
    $('#country').on('change', function() {
        var selectedCountry = $(this).val();
        var $stateGroup = $('#state').closest('.ppg-form-group');
        var $state = $('#state');
        
        // Clear and disable state dropdown by default
        $state.empty().prop('disabled', true);
        $state.append('<option value="">Select a state</option>');
        
        // Check if the selected country has states
        if (statesByCountry[selectedCountry]) {
            // Show state field and populate states
            $stateGroup.show();
            $state.prop('disabled', false);
            
            // Add states to dropdown
            statesByCountry[selectedCountry].forEach(function(state) {
                $state.append($('<option>', {
                    value: state.code,
                    text: state.name
                }));
            });
        } else {
            // Hide state field if no states available
            $stateGroup.hide();
        }
    });

    // Hide state field by default
    $('#state').closest('.ppg-form-group').hide();

    // Handle country change event
    $('#country').on('change', function() {
        var country = $(this).val();
        var stateSelect = $('#state');
        
        // Clear existing options
        stateSelect.empty().append('<option value="">Select a state (optional)</option>');
        
        // If country has states, populate them
        if (statesByCountry[country]) {
            statesByCountry[country].forEach(function(state) {
                stateSelect.append(new Option(state.name, state.code));
            });
            stateSelect.prop('disabled', false);
        } else {
            stateSelect.prop('disabled', true);
            stateSelect.val(''); // Clear any selected value
        }
        
        // Trigger change event to update Select2
        stateSelect.trigger('change');
    });

    // Handle "Others" checkbox
    $('#others_checkbox input[type="checkbox"]').on('change', function() {
        var othersField = $('#others_field');
        if ($(this).is(':checked')) {
            othersField.addClass('active').slideDown(300);
            $('#other_data').prop('required', true);
        } else {
            othersField.removeClass('active').slideUp(300);
            $('#other_data').prop('required', false).val('');
            $('#other_data_error').text('');
        }
    });

    // Handle entity type selection
    $('input[name="entity_type"]').on('change', function() {
        var businessFields = $('#business_fields');
        var isBusiness = $(this).val() === 'business';
        
        if (isBusiness) {
            businessFields.addClass('active').slideDown(300);
            $('#business_name, #business_address').prop('required', true);
        } else {
            businessFields.removeClass('active').slideUp(300);
            $('#business_name, #business_address').prop('required', false).val('');
            $('#business_name_error, #business_address_error').text('');
        }
    });

    // Validate email format
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Validate URL format
    function isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    // Validate phone format
    function isValidPhone(phone) {
        return /^[\d\s\+\-\(\)\.]+$/.test(phone);
    }

    // Handle step 4 next button
    $('#step4-next').on('click', function() {
        var isValid = false; // Start with false, will be true if any method is valid
        $('.ppg-error-message').text('');
        $('.ppg-input').removeClass('error');
        
        // Check if any contact method is selected
        var selectedMethods = $('input[name="contact_methods[]"]:checked');
        var hasSelectedMethod = selectedMethods.length > 0;
        
        if (!hasSelectedMethod) {
            // Show error message above the checkbox group
            $('#step4').find('.ppg-checkbox-group').before(
                '<div class="ppg-error-message" style="margin-bottom: 1rem;">' +
                'Please select at least one contact method. A Privacy Policy must include a way for users to contact you.' +
                '</div>'
            );
        } else {
            // Remove any existing error message
            $('#step4').find('.ppg-checkbox-group').prev('.ppg-error-message').remove();
            
            // Check each selected method until we find one that's valid
            selectedMethods.each(function() {
                var method = $(this).val();
                var valid = true;

                switch(method) {
                    case 'email':
                        var email = $('#contact_email').val().trim();
                        if (!email) {
                            $('#contact_email_error').text('Email is required');
                            $('#contact_email').addClass('error');
                            valid = false;
                        } else if (!isValidEmail(email)) {
                            $('#contact_email_error').text('Please enter a valid email address');
                            $('#contact_email').addClass('error');
                            valid = false;
                        }
                        break;

                    case 'website':
                        var url = $('#contact_url').val().trim();
                        if (!url) {
                            $('#contact_url_error').text('Website URL is required');
                            $('#contact_url').addClass('error');
                            valid = false;
                        } else if (!isValidUrl(url)) {
                            $('#contact_url_error').text('Please enter a valid URL');
                            $('#contact_url').addClass('error');
                            valid = false;
                        }
                        break;

                    case 'phone':
                        var phone = $('#contact_phone').val().trim();
                        if (!phone) {
                            $('#contact_phone_error').text('Phone number is required');
                            $('#contact_phone').addClass('error');
                            valid = false;
                        } else if (!isValidPhone(phone)) {
                            $('#contact_phone_error').text('Please enter a valid phone number');
                            $('#contact_phone').addClass('error');
                            valid = false;
                        }
                        break;

                    case 'mail':
                        if (!$('#contact_address').val().trim()) {
                            $('#contact_address_error').text('Mailing address is required');
                            $('#contact_address').addClass('error');
                            valid = false;
                        }
                        break;
                }

                if (valid) {
                    isValid = true; // If any method is valid, we can proceed
                    return false; // Break the .each() loop
                }
            });
        }

        // If any method is valid, proceed to Step 5
        if (isValid) {
            showStep(5);
        }
    });

    // Handle step 5 previous button
    $('#step5-prev').on('click', function(e) {
        e.preventDefault();
        showStep(4);
    });

    // Handle generate policy button
    $('#generate-policy').on('click', function() {
        // Get form data
        var formData = {
            policyType: $('input[name="policy_type"]:checked').val(),
            websiteUrl: $('#website_url').val(),
            websiteName: $('#website_name').val(),
            companyName: $('#business_name').val() || $('#individual_name').val(),
            country: $('#country').val(),
            state: $('#state').val(),
            contactMethods: []
        };

        // Get selected contact methods and their values
        $('input[name="contact_methods[]"]:checked').each(function() {
            var method = $(this).val();
            var value = '';
            
            switch(method) {
                case 'email':
                    value = $('#contact_email').val();
                    break;
                case 'website':
                    value = $('#contact_url').val();
                    break;
                case 'phone':
                    value = $('#contact_phone').val();
                    break;
                case 'mail':
                    value = $('#contact_address').val();
                    break;
            }
            
            formData.contactMethods.push({
                type: method,
                value: value
            });
        });

        // Get collected data types
        formData.collectedData = [];
        $('input[name="collected_data[]"]:checked').each(function() {
            formData.collectedData.push($(this).val());
        });

        // Get device permissions for app template
        formData.devicePermissions = [];
        if (formData.policyType === 'app') {
            $('input[name="device_permissions[]"]:checked').each(function() {
                formData.devicePermissions.push($(this).val());
            });
        }

        // Generate policy HTML
        var policyHtml = generatePrivacyPolicy(formData);
        
        // Show in modal
        $('.ppg-policy-preview').html(policyHtml);
        $('#policy-modal').fadeIn(300);
    });

    // Handle modal close button
    $('.ppg-modal-close').on('click', function() {
        $('#policy-modal').fadeOut(300);
    });

    // Close modal when clicking outside
    $(window).on('click', function(e) {
        if ($(e.target).is('.ppg-modal')) {
            $('#policy-modal').fadeOut(300);
        }
    });

    // Handle copy HTML button
    $('.ppg-copy-html').on('click', function() {
        // Get the policy HTML content
        var policyHtml = $('.ppg-policy-preview').html();
        
        // Create a temporary textarea
        var textarea = document.createElement('textarea');
        textarea.value = policyHtml;
        document.body.appendChild(textarea);
        
        // Select and copy the text
        textarea.select();
        document.execCommand('copy');
        
        // Remove the temporary textarea
        document.body.removeChild(textarea);
        
        // Show success message
        alert('Privacy Policy HTML has been copied to clipboard!');
    });

    // Handle download PDF button
    $('.ppg-download-pdf').on('click', function() {
        var element = $('.ppg-policy-preview')[0];
        html2pdf()
            .set({
                margin: [20, 20],
                filename: 'privacy-policy.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2 },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            })
            .from(element)
            .save();
    });

    // Handle "Start from the beginning" click
    $('#start-over').on('click', function() {
        window.location.reload();
    });

    // Helper to get admin attribution settings
    function getAttributionHtml() {
        let settings = window.ppg_ajax && window.ppg_ajax.settings ? window.ppg_ajax.settings : {};
        if (settings.show_attribution && settings.website_name && settings.website_link) {
            return `<p>This Privacy Policy has been created with the help of the <a href='${settings.website_link}' target='_blank'>${settings.website_name}</a></p>`;
        }
        return '';
    }

    // Function to generate privacy policy HTML
    function generatePrivacyPolicy(data) {
        var today = new Date();
        var date = today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        
        var contactMethods = data.contactMethods.map(function(method) {
            switch(method.type) {
                case 'email':
                    return '<li>By email: ' + method.value + '</li>';
                case 'website':
                    return '<li>By visiting our website: ' + method.value + '</li>';
                case 'phone':
                    return '<li>By phone number: ' + method.value + '</li>';
                case 'mail':
                    return '<li>By postal mail: ' + method.value + '</li>';
                default:
                    return '';
            }
        }).join('');

        var collectedDataTypes = data.collectedData.map(function(type) {
            return '<li><p>' + type + '</p></li>';
        }).join('');
        
        // Get device permissions for app template
        var devicePermissions = '';
        if (data.policyType === 'app' && data.devicePermissions && data.devicePermissions.length > 0) {
            var permissionsList = '';
            if (data.devicePermissions.includes('location')) {
                permissionsList += '<li>Information regarding your location</li>';
            }
            if (data.devicePermissions.includes('contacts')) {
                permissionsList += '<li>Information from your Device\'s phone book (contacts list)</li>';
            }
            if (data.devicePermissions.includes('camera')) {
                permissionsList += '<li>Pictures and other information from your Device\'s camera and photo library</li>';
            }
            devicePermissions = permissionsList;
        } else {
            devicePermissions = '';
        }

        // Use different templates for Website and App
        var policy = '';
        if (data.policyType === 'app') {
            policy = `
<h1>Privacy Policy</h1>
<p>Last updated: ${date}</p>
<p>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
<p>We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.</p>
${getAttributionHtml()}
<h2>Interpretation and Definitions</h2>
<h3>Interpretation</h3>
<p>The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>
<h3>Definitions</h3>
<p>For the purposes of this Privacy Policy:</p>
<ul>
<li>
<p><strong>Account</strong> means a unique account created for You to access our Service or parts of our Service.</p>
</li>
<li>
<p><strong>Affiliate</strong> means an entity that controls, is controlled by or is under common control with a party, where &quot;control&quot; means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</p>
</li>
<li>
<p><strong>Application</strong> refers to ${data.appName || 'the Application'}, the software program provided by the Company.</p>
</li>
<li>
<p><strong>Company</strong> (referred to as either &quot;the Company&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in this Agreement) refers to ${data.companyName || 'the Company'}.</p>
</li>
<li>
<p><strong>Country</strong> refers to: ${data.state ? data.state + ', ' : ''}${data.country || 'Your Country'}</p>
</li>
<li>
<p><strong>Device</strong> means any device that can access the Service such as a computer, a cellphone or a digital tablet.</p>
</li>
<li>
<p><strong>Personal Data</strong> is any information that relates to an identified or identifiable individual.</p>
</li>
<li>
<p><strong>Service</strong> refers to the Application.</p>
</li>
<li>
<p><strong>Service Provider</strong> means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analyzing how the Service is used.</p>
</li>
<li>
<p><strong>Usage Data</strong> refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).</p>
</li>
<li>
<p><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</p>
</li>
</ul>
<h2>Collecting and Using Your Personal Data</h2>
<h3>Types of Data Collected</h3>
<h4>Personal Data</h4>
<p>While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:</p>
<ul>
${collectedDataTypes}
<li>
<p>Usage Data</p>
</li>
</ul>
<h4>Usage Data</h4>
<p>Usage Data is collected automatically when using the Service.</p>
<p>Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.</p>
<p>When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.</p>
<p>We may also collect information that Your browser sends whenever You visit our Service or when You access the Service by or through a mobile device.</p>
<h4>Information Collected while Using the Application</h4>
<p>While using Our Application, in order to provide features of Our Application, We may collect, with Your prior permission:</p>
<ul>
${devicePermissions}
</ul>
<p>We use this information to provide features of Our Service, to improve and customize Our Service. The information may be uploaded to the Company's servers and/or a Service Provider's server or it may be simply stored on Your device.</p>
<p>You can enable or disable access to this information at any time, through Your Device settings.</p>
<h3>Use of Your Personal Data</h3>
<p>The Company may use Personal Data for the following purposes:</p>
<ul>
<li>
<p><strong>To provide and maintain our Service</strong>, including to monitor the usage of our Service.</p>
</li>
<li>
<p><strong>To manage Your Account:</strong> to manage Your registration as a user of the Service. The Personal Data You provide can give You access to different functionalities of the Service that are available to You as a registered user.</p>
</li>
<li>
<p><strong>For the performance of a contract:</strong> the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased or of any other contract with Us through the Service.</p>
</li>
<li>
<p><strong>To contact You:</strong> To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication, such as a mobile application's push notifications regarding updates or informative communications related to the functionalities, products or contracted services, including the security updates, when necessary or reasonable for their implementation.</p>
</li>
<li>
<p><strong>To provide You</strong> with news, special offers and general information about other goods, services and events which we offer that are similar to those that you have already purchased or enquired about unless You have opted not to receive such information.</p>
</li>
<li>
<p><strong>To manage Your requests:</strong> To attend and manage Your requests to Us.</p>
</li>
<li>
<p><strong>For business transfers:</strong> We may use Your information to evaluate or conduct a merger, divestiture, restructuring, reorganization, dissolution, or other sale or transfer of some or all of Our assets, whether as a going concern or as part of bankruptcy, liquidation, or similar proceeding, in which Personal Data held by Us about our Service users is among the assets transferred.</p>
</li>
<li>
<p><strong>For other purposes</strong>: We may use Your information for other purposes, such as data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns and to evaluate and improve our Service, products, services, marketing and your experience.</p>
</li>
</ul>
<p>We may share Your personal information in the following situations:</p>
<ul>
<li><strong>With Service Providers:</strong> We may share Your personal information with Service Providers to monitor and analyze the use of our Service,  to contact You.</li>
<li><strong>For business transfers:</strong> We may share or transfer Your personal information in connection with, or during negotiations of, any merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company.</li>
<li><strong>With Affiliates:</strong> We may share Your information with Our affiliates, in which case we will require those affiliates to honor this Privacy Policy. Affiliates include Our parent company and any other subsidiaries, joint venture partners or other companies that We control or that are under common control with Us.</li>
<li><strong>With business partners:</strong> We may share Your information with Our business partners to offer You certain products, services or promotions.</li>
<li><strong>With other users:</strong> when You share personal information or otherwise interact in the public areas with other users, such information may be viewed by all users and may be publicly distributed outside.</li>
<li><strong>With Your consent</strong>: We may disclose Your personal information for any other purpose with Your consent.</li>
</ul>
<h3>Retention of Your Personal Data</h3>
<p>The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations (for example, if we are required to retain your data to comply with applicable laws), resolve disputes, and enforce our legal agreements and policies.</p>
<p>The Company will also retain Usage Data for internal analysis purposes. Usage Data is generally retained for a shorter period of time, except when this data is used to strengthen the security or to improve the functionality of Our Service, or We are legally obligated to retain this data for longer time periods.</p>
<h3>Transfer of Your Personal Data</h3>
<p>Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. It means that this information may be transferred to — and maintained on — computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ than those from Your jurisdiction.</p>
<p>Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer.</p>
<p>The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer of Your Personal Data will take place to an organization or a country unless there are adequate controls in place including the security of Your data and other personal information.</p>
<h3>Delete Your Personal Data</h3>
<p>You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.</p>
<p>Our Service may give You the ability to delete certain information about You from within the Service.</p>
<p>You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, and visiting the account settings section that allows you to manage Your personal information. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us.</p>
<p>Please note, however, that We may need to retain certain information when we have a legal obligation or lawful basis to do so.</p>
<h3>Disclosure of Your Personal Data</h3>
<h4>Business Transactions</h4>
<p>If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.</p>
<h4>Law enforcement</h4>
<p>Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).</p>
<h4>Other legal requirements</h4>
<p>The Company may disclose Your Personal Data in the good faith belief that such action is necessary to:</p>
<ul>
<li>Comply with a legal obligation</li>
<li>Protect and defend the rights or property of the Company</li>
<li>Prevent or investigate possible wrongdoing in connection with the Service</li>
<li>Protect the personal safety of Users of the Service or the public</li>
<li>Protect against legal liability</li>
</ul>
<h3>Security of Your Personal Data</h3>
<p>The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security.</p>
<h2>Children's Privacy</h2>
<p>Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us. If We become aware that We have collected Personal Data from anyone under the age of 13 without verification of parental consent, We take steps to remove that information from Our servers.</p>
<p>If We need to rely on consent as a legal basis for processing Your information and Your country requires consent from a parent, We may require Your parent's consent before We collect and use that information.</p>
<h2>Links to Other Websites</h2>
<p>Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit.</p>
<p>We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.</p>
<h2>Changes to this Privacy Policy</h2>
<p>We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.</p>
<p>We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the &quot;Last updated&quot; date at the top of this Privacy Policy.</p>
<p>You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>
<h2>Contact Us</h2>
<p>If you have any questions about this Privacy Policy, You can contact us:</p>
<ul>
${contactMethods}
</ul>`;
        } else {
            policy = `
            <h1>Privacy Policy</h1>
            <p>Last updated: ${date}</p>
            <p>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
            <p>We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.</p>
            ${getAttributionHtml()}
            
            <h2>Interpretation and Definitions</h2>
            <h3>Interpretation</h3>
            <p>The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>
            
            <h3>Definitions</h3>
            <p>For the purposes of this Privacy Policy:</p>
            <ul>
                <li>
                    <p><strong>Account</strong> means a unique account created for You to access our Service or parts of our Service.</p>
                </li>
                <li>
                    <p><strong>Affiliate</strong> means an entity that controls, is controlled by or is under common control with a party, where &quot;control&quot; means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</p>
                </li>
                <li>
                    <p><strong>Company</strong> (referred to as either &quot;the Company&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in this Agreement) refers to ${data.companyName}.</p>
                </li>
                <li>
                    <p><strong>Cookies</strong> are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website among its many uses.</p>
                </li>
                <li>
                    <p><strong>Country</strong> refers to: ${data.state ? data.state + ', ' : ''}${data.country}</p>
                </li>
                <li>
                    <p><strong>Device</strong> means any device that can access the Service such as a computer, a cellphone or a digital tablet.</p>
                </li>
                <li>
                    <p><strong>Personal Data</strong> is any information that relates to an identified or identifiable individual.</p>
                </li>
                <li>
                    <p><strong>Service</strong> refers to the ${data.policyType === 'website' ? 'Website' : 'Application'}.</p>
                </li>
                <li>
                    <p><strong>Service Provider</strong> means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analyzing how the Service is used.</p>
                </li>
                <li>
                    <p><strong>Usage Data</strong> refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).</p>
                </li>
                <li>
                    <p><strong>Website</strong> refers to ${data.websiteName}, accessible from ${data.websiteUrl}</p>
                </li>
                <li>
                    <p><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</p>
                </li>
            </ul>

            <h2>Collecting and Using Your Personal Data</h2>
            <h3>Types of Data Collected</h3>
            <h4>Personal Data</h4>
            <p>While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:</p>
            <ul>
                ${collectedDataTypes}
                <li>
                    <p>Usage Data</p>
                </li>
            </ul>

            <h4>Usage Data</h4>
            <p>Usage Data is collected automatically when using the Service.</p>
            <p>Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.</p>
            <p>When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.</p>
            <p>We may also collect information that Your browser sends whenever You visit our Service or when You access the Service by or through a mobile device.</p>

            <h4>Tracking Technologies and Cookies</h4>
            <p>We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information. Tracking technologies used are beacons, tags, and scripts to collect and track information and to improve and analyze Our Service. The technologies We use may include:</p>
            <ul>
                <li><strong>Cookies or Browser Cookies.</strong> A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies or to indicate when a Cookie is being sent. However, if You do not accept Cookies, You may not be able to use some parts of our Service. Unless you have adjusted Your browser setting so that it will refuse Cookies, our Service may use Cookies.</li>
                <li><strong>Web Beacons.</strong> Certain sections of our Service and our emails may contain small electronic files known as web beacons (also referred to as clear gifs, pixel tags, and single-pixel gifs) that permit the Company, for example, to count users who have visited those pages or opened an email and for other related website statistics (for example, recording the popularity of a certain section and verifying system and server integrity).</li>
            </ul>

            <p>We use both Session and Persistent Cookies for the purposes set out below:</p>
            <ul>
                <li>
                    <p><strong>Necessary / Essential Cookies</strong></p>
                    <p>Type: Session Cookies</p>
                    <p>Administered by: Us</p>
                    <p>Purpose: These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that You have asked for cannot be provided, and We only use these Cookies to provide You with those services.</p>
                </li>
                <li>
                    <p><strong>Cookies Policy / Notice Acceptance Cookies</strong></p>
                    <p>Type: Persistent Cookies</p>
                    <p>Administered by: Us</p>
                    <p>Purpose: These Cookies identify if users have accepted the use of cookies on the Website.</p>
                </li>
                <li>
                    <p><strong>Functionality Cookies</strong></p>
                    <p>Type: Persistent Cookies</p>
                    <p>Administered by: Us</p>
                    <p>Purpose: These Cookies allow us to remember choices You make when You use the Website, such as remembering your login details or language preference. The purpose of these Cookies is to provide You with a more personal experience and to avoid You having to re-enter your preferences every time You use the Website.</p>
                </li>
            </ul>

            <p>For more information about the cookies we use and your choices regarding cookies, please visit our Cookies Policy or the Cookies section of our Privacy Policy.</p>

            <h3>Use of Your Personal Data</h3>
            <p>The Company may use Personal Data for the following purposes:</p>
            <ul>
                <li>
                    <p><strong>To provide and maintain our Service</strong>, including to monitor the usage of our Service.</p>
                </li>
                <li>
                    <p><strong>To manage Your Account:</strong> to manage Your registration as a user of the Service. The Personal Data You provide can give You access to different functionalities of the Service that are available to You as a registered user.</p>
                </li>
                <li>
                    <p><strong>For the performance of a contract:</strong> the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased or of any other contract with Us through the Service.</p>
                </li>
                <li>
                    <p><strong>To contact You:</strong> To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication, such as a mobile application's push notifications regarding updates or informative communications related to the functionalities, products or contracted services.</p>
                </li>
                <li>
                    <p><strong>To provide You</strong> with news, special offers and general information about other goods, services and events which we offer that are similar to those that you have already purchased or enquired about unless You have opted not to receive such information.</p>
                </li>
                <li>
                    <p><strong>To manage Your requests:</strong> To attend and manage Your requests to Us.</p>
                </li>
                <li>
                    <p><strong>For business transfers:</strong> We may use Your information to evaluate or conduct a merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company.</p>
                </li>
                <li>
                    <p><strong>For other purposes</strong>: We may use Your information for other purposes, such as data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns and to evaluate and improve our Service, products, services, marketing and your experience.</p>
                </li>
            </ul>

            <p>We may share Your personal information in the following situations:</p>
            <ul>
                <li><strong>With Service Providers:</strong> We may share Your personal information with Service Providers to monitor and analyze the use of our Service,  to contact You.</li>
                <li><strong>For business transfers:</strong> We may share or transfer Your personal information in connection with, or during negotiations of, any merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company.</li>
                <li><strong>With Affiliates:</strong> We may share Your information with Our affiliates, in which case we will require those affiliates to honor this Privacy Policy. Affiliates include Our parent company and any other subsidiaries, joint venture partners or other companies that We control or that are under common control with Us.</li>
                <li><strong>With business partners:</strong> We may share Your information with Our business partners to offer You certain products, services or promotions.</li>
                <li><strong>With other users:</strong> when You share personal information or otherwise interact in the public areas with other users, such information may be viewed by all users and may be publicly distributed outside.</li>
                <li><strong>With Your consent</strong>: We may disclose Your personal information for any other purpose with Your consent.</li>
            </ul>

            <h3>Retention of Your Personal Data</h3>
            <p>The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations (for example, if we are required to retain your data to comply with applicable laws), resolve disputes, and enforce our legal agreements and policies.</p>
            <p>The Company will also retain Usage Data for internal analysis purposes. Usage Data is generally retained for a shorter period of time, except when this data is used to strengthen the security or to improve the functionality of Our Service, or We are legally obligated to retain this data for longer time periods.</p>

            <h3>Transfer of Your Personal Data</h3>
            <p>Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. It means that this information may be transferred to — and maintained on — computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ than those from Your jurisdiction.</p>
            <p>Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer.</p>
            <p>The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer of Your Personal Data will take place to an organization or a country unless there are adequate controls in place including the security of Your data and other personal information.</p>

            <h3>Delete Your Personal Data</h3>
            <p>You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.</p>
            <p>Our Service may give You the ability to delete certain information about You from within the Service.</p>
            <p>You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, and visiting the account settings section that allows you to manage Your personal information. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us.</p>
            <p>Please note, however, that We may need to retain certain information when we have a legal obligation or lawful basis to do so.</p>

            <h3>Disclosure of Your Personal Data</h3>
            <h4>Business Transactions</h4>
            <p>If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.</p>

            <h4>Law enforcement</h4>
            <p>Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).</p>

            <h4>Other legal requirements</h4>
            <p>The Company may disclose Your Personal Data in the good faith belief that such action is necessary to:</p>
            <ul>
                <li>Comply with a legal obligation</li>
                <li>Protect and defend the rights or property of the Company</li>
                <li>Prevent or investigate possible wrongdoing in connection with the Service</li>
                <li>Protect the personal safety of Users of the Service or the public</li>
                <li>Protect against legal liability</li>
            </ul>

            <h3>Security of Your Personal Data</h3>
            <p>The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security.</p>

            <h2>Children's Privacy</h2>
            <p>Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us. If We become aware that We have collected Personal Data from anyone under the age of 13 without verification of parental consent, We take steps to remove that information from Our servers.</p>
            <p>If We need to rely on consent as a legal basis for processing Your information and Your country requires consent from a parent, We may require Your parent's consent before We collect and use that information.</p>

            <h2>Links to Other Websites</h2>
            <p>Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit.</p>
            <p>We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.</p>

            <h2>Changes to this Privacy Policy</h2>
            <p>We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.</p>
            <p>We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the &quot;Last updated&quot; date at the top of this Privacy Policy.</p>
            <p>You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>

            <h2>Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, You can contact us:</p>
            <ul>${contactMethods}</ul>`;
        }

        return policy;
    }

});
