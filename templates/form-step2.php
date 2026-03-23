<div class="ppg-step" id="step2">
    <!-- Website Details Section -->
    <div id="website-details" style="display: none;">
        <h2>Website Details</h2>
        <div class="ppg-form-row">
            <div class="ppg-form-group">
                <label for="website_url">Website URL <span class="required">*</span></label>
                <input type="url" id="website_url" name="website_url" 
                       placeholder="http://www.mysite.com" required
                       class="ppg-input" pattern="https?://.+" />
                <div class="ppg-error-message" id="website_url_error"></div>
            </div>

            <div class="ppg-form-group">
                <label for="website_name">Website Name <span class="required">*</span></label>
                <input type="text" id="website_name" name="website_name" 
                       placeholder="My Site" required
                       class="ppg-input" />
                <div class="ppg-error-message" id="website_name_error"></div>
            </div>
        </div>
    </div>

    <!-- App Details Section -->
    <div id="app-details" style="display: none;">
        <h2>App Details</h2>
        <div class="ppg-form-row">
            <div class="ppg-form-group">
                <label for="app_name">App Name <span class="required">*</span></label>
                <input type="text" id="app_name" name="app_name" 
                       placeholder="My App" required
                       class="ppg-input" />
                <div class="ppg-error-message" id="app_name_error"></div>
            </div>
        </div>
    </div>

    <!-- Common Fields -->
    <div class="ppg-step-content">
        <!-- Entity Type Selection -->
        <div class="ppg-form-group">
            <label>Entity Type <span class="required">*</span></label>
            <div class="ppg-radio-group entity-type">
                <div class="ppg-radio-item">
                    <input type="radio" id="entity_individual" name="entity_type" value="individual">
                    <label for="entity_individual">
                        <div class="ppg-radio-icon">
                            <svg viewBox="0 0 24 24" width="24" height="24">
                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                            </svg>
                        </div>
                        <div class="ppg-radio-content">
                            <span class="ppg-radio-title">I'm an Individual</span>
                            <span class="ppg-radio-description">Personal website or blog</span>
                        </div>
                    </label>
                </div>

                <div class="ppg-radio-item">
                    <input type="radio" id="entity_business" name="entity_type" value="business">
                    <label for="entity_business">
                        <div class="ppg-radio-icon">
                            <svg viewBox="0 0 24 24" width="24" height="24">
                                <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/>
                            </svg>
                        </div>
                        <div class="ppg-radio-content">
                            <span class="ppg-radio-title">I'm a Business</span>
                            <span class="ppg-radio-description">Company or organization</span>
                        </div>
                    </label>
                </div>
            </div>
            <div class="ppg-error-message" id="entity_type_error"></div>
        </div>

        <!-- Business Fields -->
        <div id="business_fields" class="ppg-business-fields" style="display: none;">
            <div class="ppg-form-row">
                <div class="ppg-form-group">
                    <label for="business_name">Business Name <span class="required">*</span></label>
                    <input type="text" id="business_name" name="business_name" 
                           class="ppg-input" placeholder="My Company LLC" required />
                    <div class="ppg-error-message" id="business_name_error"></div>
                </div>

                <div class="ppg-form-group">
                    <label for="business_address">Business Address <span class="required">*</span></label>
                    <input type="text" id="business_address" name="business_address" 
                           class="ppg-input" placeholder="1 Cupertino, CA 95014" required />
                    <div class="ppg-error-message" id="business_address_error"></div>
                </div>
            </div>
        </div>

        <!-- Location Fields -->
        <div class="ppg-form-row">
            <div class="ppg-form-group">
                <label for="country">Country <span class="required">*</span></label>
                <select id="country" name="country" class="ppg-select" required>
                    <option value="">Select a country</option>
                </select>
                <div class="ppg-error-message" id="country_error"></div>
            </div>

            <div class="ppg-form-group">
                <label for="state">State/Province</label>
                <select id="state" name="state" class="ppg-select" disabled>
                    <option value="">Select a state</option>
                </select>
                <div class="ppg-error-message" id="state_error"></div>
            </div>
        </div>
    </div>

    <!-- Navigation Buttons -->
    <div class="ppg-button-group">
        <button type="button" class="ppg-prev-button" id="step2-prev">GO BACK</button>
        <button type="button" class="ppg-next-button" id="step2-next">NEXT</button>
    </div>
</div>
