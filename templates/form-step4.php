<div class="ppg-step" id="step4">
    <h2>How can users contact you for any questions regarding your Privacy Policy?</h2>
    <p class="ppg-subtitle">Select at least one contact method. This is required for your Privacy Policy.</p>
    
    <div class="ppg-step-content">
        <div class="ppg-checkbox-group">
            <!-- Email Contact Method -->
            <label class="ppg-checkbox-item">
                <input type="checkbox" name="contact_methods[]" value="email">
                <span class="ppg-checkbox-mark"></span>
                <div class="ppg-checkbox-content">
                    <span class="ppg-checkbox-title">By email</span>
                </div>
            </label>
            <div class="ppg-conditional-field" id="email_field" style="display: none;">
                <div class="ppg-form-group">
                    <label for="contact_email">What's the email?</label>
                    <input type="email" id="contact_email" name="contact_email" 
                           class="ppg-input" placeholder="office@mycompany.com">
                    <div class="ppg-error-message" id="contact_email_error"></div>
                </div>
            </div>

            <!-- Website Contact Method -->
            <label class="ppg-checkbox-item">
                <input type="checkbox" name="contact_methods[]" value="website">
                <span class="ppg-checkbox-mark"></span>
                <div class="ppg-checkbox-content">
                    <span class="ppg-checkbox-title">By visiting a page on our website</span>
                </div>
            </label>
            <div class="ppg-conditional-field" id="website_field" style="display: none;">
                <div class="ppg-form-group">
                    <label for="contact_url">What's the link?</label>
                    <input type="url" id="contact_url" name="contact_url" 
                           class="ppg-input" placeholder="http://www.mycompany.com/contact">
                    <div class="ppg-error-message" id="contact_url_error"></div>
                </div>
            </div>

            <!-- Phone Contact Method -->
            <label class="ppg-checkbox-item">
                <input type="checkbox" name="contact_methods[]" value="phone">
                <span class="ppg-checkbox-mark"></span>
                <div class="ppg-checkbox-content">
                    <span class="ppg-checkbox-title">By phone number</span>
                </div>
            </label>
            <div class="ppg-conditional-field" id="phone_field" style="display: none;">
                <div class="ppg-form-group">
                    <label for="contact_phone">What's the phone number?</label>
                    <input type="tel" id="contact_phone" name="contact_phone" 
                           class="ppg-input" placeholder="408.996.1010">
                    <div class="ppg-error-message" id="contact_phone_error"></div>
                </div>
            </div>

            <!-- Mail Contact Method -->
            <label class="ppg-checkbox-item">
                <input type="checkbox" name="contact_methods[]" value="mail">
                <span class="ppg-checkbox-mark"></span>
                <div class="ppg-checkbox-content">
                    <span class="ppg-checkbox-title">By sending post mail</span>
                </div>
            </label>
            <div class="ppg-conditional-field" id="mail_field" style="display: none;">
                <div class="ppg-form-group">
                    <label for="contact_address">What's the address?</label>
                    <textarea id="contact_address" name="contact_address" 
                              class="ppg-input" rows="3"
                              placeholder="767 Fifth Avenue New York, NY 10153, United States"></textarea>
                    <div class="ppg-error-message" id="contact_address_error"></div>
                </div>
            </div>
        </div>

        <div class="ppg-button-group">
            <button type="button" class="ppg-prev-button" id="step4-prev">BACK</button>
            <button type="button" class="ppg-next-button" id="step4-next">Next</button>
        </div>
    </div>
</div>
