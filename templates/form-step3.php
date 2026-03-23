<div class="ppg-step" id="step3">
    <h2>What kind of personal information do you collect from users?</h2>
    <p class="ppg-subtitle">Click all that apply</p>
    
    <div class="ppg-step-content">
        <div class="ppg-checkbox-group">
            <label class="ppg-checkbox-item">
                <input type="checkbox" name="collected_data[]" value="email">
                <span class="ppg-checkbox-mark"></span>
                <div class="ppg-checkbox-content">
                    <span class="ppg-checkbox-title">Email address</span>
                </div>
            </label>

            <label class="ppg-checkbox-item">
                <input type="checkbox" name="collected_data[]" value="name">
                <span class="ppg-checkbox-mark"></span>
                <div class="ppg-checkbox-content">
                    <span class="ppg-checkbox-title">First name and last name</span>
                </div>
            </label>

            <label class="ppg-checkbox-item">
                <input type="checkbox" name="collected_data[]" value="phone">
                <span class="ppg-checkbox-mark"></span>
                <div class="ppg-checkbox-content">
                    <span class="ppg-checkbox-title">Phone number</span>
                </div>
            </label>

            <label class="ppg-checkbox-item">
                <input type="checkbox" name="collected_data[]" value="address">
                <span class="ppg-checkbox-mark"></span>
                <div class="ppg-checkbox-content">
                    <span class="ppg-checkbox-title">Address, State, Province, ZIP/Postal code, City</span>
                </div>
            </label>

            <label class="ppg-checkbox-item">
                <input type="checkbox" name="collected_data[]" value="social">
                <span class="ppg-checkbox-mark"></span>
                <div class="ppg-checkbox-content">
                    <span class="ppg-checkbox-title">Social Media Profile information</span>
                    <span class="ppg-checkbox-description">(e.g., Connect with Facebook, Sign In With Twitter)</span>
                </div>
            </label>

            <label class="ppg-checkbox-item" id="others_checkbox">
                <input type="checkbox" name="collected_data[]" value="others">
                <span class="ppg-checkbox-mark"></span>
                <div class="ppg-checkbox-content">
                    <span class="ppg-checkbox-title">Others</span>
                    <span class="ppg-checkbox-description">Please specify below</span>
                </div>
            </label>
        </div>

        <div id="others_text" class="ppg-form-group" style="display: none;">
            <label for="others_info">Specify other data collected <span style="color:#888;font-weight:normal;">(e.g., Payment details, IP address)</span></label>
            <input type="text" id="others_info" name="others_info" class="ppg-input" placeholder="e.g., Payment details, IP address">
            <div class="ppg-error-message" id="others_info_error"></div>
        </div>

        <!-- Device Permissions Section (for mobile apps) -->
        <div id="device_permissions" class="ppg-device-permissions" style="display: none;">
            <h2>Select additional information you collect from a device (mobile/tablet)</h2>
            <p class="ppg-subtitle">Skip selecting an option if none apply to you</p>

            <div class="ppg-checkbox-group">
                <label class="ppg-checkbox-item">
                    <input type="checkbox" name="device_permissions[]" value="location">
                    <span class="ppg-checkbox-mark"></span>
                    <div class="ppg-checkbox-content">
                        <span class="ppg-checkbox-title">Location (GPS)</span>
                    </div>
                </label>

                <label class="ppg-checkbox-item">
                    <input type="checkbox" name="device_permissions[]" value="contacts">
                    <span class="ppg-checkbox-mark"></span>
                    <div class="ppg-checkbox-content">
                        <span class="ppg-checkbox-title">Phonebook (Contacts list)</span>
                    </div>
                </label>

                <label class="ppg-checkbox-item">
                    <input type="checkbox" name="device_permissions[]" value="camera">
                    <span class="ppg-checkbox-mark"></span>
                    <div class="ppg-checkbox-content">
                        <span class="ppg-checkbox-title">Camera (Pictures)</span>
                    </div>
                </label>
            </div>
        </div>
    </div>

    <div class="ppg-button-group">
        <button type="button" class="ppg-prev-button" id="step3-prev">BACK</button>
        <button type="button" class="ppg-next-button" id="step3-next">NEXT</button>
    </div>
</div>
