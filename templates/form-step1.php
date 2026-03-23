<div id="ppg-form-container" class="ppg-form-container">
    <!-- Progress Bar -->
    <div class="ppg-progress">
        <div class="ppg-progress-step active">
            <div class="ppg-progress-number">1</div>
            <div class="ppg-progress-label">Policy Type</div>
        </div>
        <div class="ppg-progress-step">
            <div class="ppg-progress-number">2</div>
            <div class="ppg-progress-label">Details</div>
        </div>
        <div class="ppg-progress-step">
            <div class="ppg-progress-number">3</div>
            <div class="ppg-progress-label">Data Collection</div>
        </div>
        <div class="ppg-progress-step">
            <div class="ppg-progress-number">4</div>
            <div class="ppg-progress-label">Contact Info</div>
        </div>
        <div class="ppg-progress-step">
            <div class="ppg-progress-number">5</div>
            <div class="ppg-progress-label">Finalize</div>
        </div>
    </div>

    <div class="ppg-step active" id="step1">
        <h2>Where will your Privacy Policy be used?</h2>
        
        <div class="ppg-step-content">
            <div class="ppg-radio-group policy-type">
                <div class="ppg-radio-item">
                    <input type="radio" id="policy_website" name="policy_type" value="website">
                    <label for="policy_website">
                        <div class="ppg-radio-icon">
                            <svg viewBox="0 0 24 24" width="24" height="24">
                                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z"/>
                            </svg>
                        </div>
                        <div class="ppg-radio-content">
                            <span class="ppg-radio-title">Website</span>
                            <span class="ppg-radio-description">For a website or blog</span>
                        </div>
                    </label>
                </div>

                <div class="ppg-radio-item">
                    <input type="radio" id="policy_app" name="policy_type" value="app">
                    <label for="policy_app">
                        <div class="ppg-radio-icon">
                            <svg viewBox="0 0 24 24" width="24" height="24">
                                <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/>
                            </svg>
                        </div>
                        <div class="ppg-radio-content">
                            <span class="ppg-radio-title">Mobile App</span>
                            <span class="ppg-radio-description">For iOS, Android or other apps</span>
                        </div>
                    </label>
                </div>
            </div>
            <div class="ppg-error-message" id="policy_type_error"></div>

            <div class="ppg-button-group centered">
                <button type="button" class="ppg-next-button" id="step1-next" disabled>
                    Continue & Generate Privacy Policy
                </button>
            </div>
        </div>
    </div>

    <!-- Include other steps -->
    <?php include 'form-step2.php'; ?>
    <?php include 'form-step3.php'; ?>
    <?php include 'form-step4.php'; ?>
    <?php include 'form-step5.php'; ?>
</div>

<!-- Initialize jQuery and other scripts -->
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/select2/4.1.0-rc.0/js/select2.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
