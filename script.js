/**
 * Email Preferences Form Functionality
 * Enhanced with Bootstrap Form Switches
 */
document.addEventListener('DOMContentLoaded', function() {
    // Get references to elements
    const preferencesForm = document.getElementById('preferencesForm');
    const successMessage = document.getElementById('successMessage');
    const selectAllCheckbox = document.getElementById('selectAll');
    
    // Get only checkbox inputs (excluding radio buttons and dark mode toggle)
    const preferenceCheckboxes = document.querySelectorAll('.form-check-input[type="checkbox"]:not(#selectAll):not(#darkModeToggle)');
    
    // Initialize the Select All checkbox state based on current preference checkboxes
    updateSelectAllCheckboxState();
    
    // Add event listener to the Select All checkbox
    selectAllCheckbox.addEventListener('change', function() {
        const isChecked = this.checked;
        
        // Apply the same checked state to all preference checkboxes (not radio buttons)
        preferenceCheckboxes.forEach(function(checkbox) {
            checkbox.checked = isChecked;
        });
    });
    
    // Add event listeners to all preference checkboxes to update the Select All state
    preferenceCheckboxes.forEach(function(checkbox) {
        checkbox.addEventListener('change', updateSelectAllCheckboxState);
    });
    
    /**
     * Updates the state of the Select All checkbox based on the state of all preference checkboxes
     */
    function updateSelectAllCheckboxState() {
        const checkedCount = document.querySelectorAll('.form-check-input[type="checkbox"]:checked:not(#selectAll):not(#darkModeToggle)').length;
        const totalCount = preferenceCheckboxes.length;
        
        // If all checkboxes are checked, check the Select All checkbox
        if (checkedCount === totalCount) {
            selectAllCheckbox.checked = true;
            selectAllCheckbox.indeterminate = false;
            document.querySelector('label[for="selectAll"]').innerHTML = 
                '<i class="bi bi-check-all me-2 text-primary"></i>Deselect All';
        } 
        // If no checkboxes are checked, uncheck the Select All checkbox
        else if (checkedCount === 0) {
            selectAllCheckbox.checked = false;
            selectAllCheckbox.indeterminate = false;
            document.querySelector('label[for="selectAll"]').innerHTML = 
                '<i class="bi bi-check-all me-2 text-primary"></i>Select All';
        } 
        // If some but not all checkboxes are checked, set Select All to indeterminate state
        else {
            selectAllCheckbox.checked = false;
            selectAllCheckbox.indeterminate = true;
            document.querySelector('label[for="selectAll"]').innerHTML = 
                '<i class="bi bi-check-all me-2 text-primary"></i>Select/Deselect All';
        }
    }
    
    // Add event listener to form submission
    preferencesForm.addEventListener('submit', function(event) {
        // Prevent the default form submission for demo purposes
        event.preventDefault();
        
        // Show form submission in progress UI
        toggleFormElements(true);
        
        // Simulate form submission delay
        setTimeout(function() {
            // Show success message
            successMessage.classList.remove('d-none');
            
            // Re-enable form elements after showing success
            toggleFormElements(false);
            
            // Scroll to the success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Announce success to screen readers
            const ariaLiveRegion = document.createElement('div');
            ariaLiveRegion.setAttribute('aria-live', 'assertive');
            ariaLiveRegion.setAttribute('class', 'visually-hidden');
            ariaLiveRegion.textContent = 'Your email preferences have been updated successfully!';
            document.body.appendChild(ariaLiveRegion);
            
            // Remove the live region after announcement
            setTimeout(function() {
                document.body.removeChild(ariaLiveRegion);
            }, 3000);
            
            // Automatically hide the success message after 5 seconds
            setTimeout(function() {
                successMessage.classList.add('d-none');
            }, 5000);
        }, 1000); // Simulate server delay
        
        // Remove the selectAll checkbox from form submission if needed
        if (selectAllCheckbox.checked) {
            // We keep it in the form if it's checked, as it might be useful for the server
            // to know the user selected all options
        } else {
            // If it's not checked or in indeterminate state, we might not want to send it
            if (selectAllCheckbox.indeterminate) {
                // Optional: We could add a hidden field here to indicate partial selection
                // const hiddenField = document.createElement('input');
                // hiddenField.type = 'hidden';
                // hiddenField.name = 'partialSelection';
                // hiddenField.value = 'true';
                // preferencesForm.appendChild(hiddenField);
            }
        }
        
        // Log the preferences to the console before submitting (for demo purposes)
        const preferences = {
            criticalAlerts: document.getElementById('criticalAlerts').checked,
            specialOffers: document.getElementById('specialOffers').checked,
            irsChanges: document.getElementById('irsChanges').checked,
            newsletter: document.getElementById('newsletter').checked
        };
        console.log('Submitting preferences:', preferences);
        
        // The form will automatically submit to the action URL
        // The page will navigate away, so we don't need to reset UI elements
        
        // We'll show the success message briefly before the form submits
        // This provides visual feedback that the form is being processed
        successMessage.classList.remove('d-none');
        
        // We don't prevent default form submission - the form will submit normally
    });
    
    /**
     * Toggle the disabled state of all form elements
     * @param {boolean} disabled - Whether the elements should be disabled
     */
    function toggleFormElements(disabled) {
        // Disable/enable all form controls
        document.querySelectorAll('.form-check-input, input[type="radio"]').forEach(function(control) {
            control.disabled = disabled;
        });
        
        // Disable/enable the submit button and cancel link
        const submitButton = preferencesForm.querySelector('button[type="submit"]');
        const cancelLink = document.querySelector('.btn-cancel');
        
        submitButton.disabled = disabled;
        cancelLink.setAttribute('aria-disabled', disabled);
        cancelLink.style.pointerEvents = disabled ? 'none' : 'auto';
        
        // Add/remove a loading spinner to the button when disabled/enabled
        if (disabled) {
            submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Saving...';
            submitButton.setAttribute('aria-busy', 'true');
        } else {
            submitButton.innerHTML = 'Save Preferences';
            submitButton.removeAttribute('aria-busy');
        }
    }
    
    // Enhanced keyboard accessibility
    document.querySelectorAll('.form-check-input').forEach(function(input) {
        // Add keyboard handling
        input.addEventListener('keydown', function(e) {
            // Space or Enter key activates the control
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Add hover and focus effects for better UX - exclude dark mode toggle
    document.querySelectorAll('.form-check:not(.select-all-container .form-check):not(.dark-mode-toggle .form-check)').forEach(function(formCheck) {
        // Add hover effect
        formCheck.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'rgba(13, 110, 253, 0.05)';
            this.style.borderRadius = '6px';
        });
        
        formCheck.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
        
        // Add focus effect for accessibility
        const checkbox = formCheck.querySelector('.form-check-input');
        if (checkbox) {
            checkbox.addEventListener('focus', function() {
                formCheck.style.backgroundColor = 'rgba(13, 110, 253, 0.05)';
                formCheck.style.borderRadius = '6px';
            });
            
            checkbox.addEventListener('blur', function() {
                formCheck.style.backgroundColor = '';
            });
        }
    });
    
    // Add tooltips for additional information (requires Bootstrap JS)
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Cancel button functionality
    document.querySelector('.btn-cancel').addEventListener('click', function(e) {
        e.preventDefault();
        
        // Reset the form
        preferencesForm.reset();
        
        // Update the Select All checkbox state
        updateSelectAllCheckboxState();
        
        // Show toast or alert indicating the action was cancelled
        const cancelAlert = document.createElement('div');
        cancelAlert.className = 'alert alert-info position-fixed bottom-0 start-50 translate-middle-x mb-4 shadow-sm';
        cancelAlert.setAttribute('role', 'alert');
        cancelAlert.setAttribute('aria-live', 'polite');
        cancelAlert.innerHTML = '<i class="bi bi-info-circle me-2"></i>Changes were discarded.';
        document.body.appendChild(cancelAlert);
        
        // Remove the alert after 3 seconds
        setTimeout(function() {
            cancelAlert.style.opacity = '0';
            cancelAlert.style.transition = 'opacity 0.5s';
            
            setTimeout(function() {
                document.body.removeChild(cancelAlert);
            }, 500);
        }, 3000);
    });
    
    // Make form controls more accessible with clearer focus states
    document.querySelectorAll('.form-check-input, button, a').forEach(function(element) {
        // Add keyboard focus enhancement
        element.addEventListener('keyup', function(e) {
            if (e.key === 'Tab') {
                this.classList.add('keyboard-focus');
            }
        });
        
        element.addEventListener('blur', function() {
            this.classList.remove('keyboard-focus');
        });
        
        // Add touch feedback for mobile
        if ('ontouchstart' in window) {
            element.addEventListener('touchstart', function() {
                this.classList.add('touch-active');
            });
            
            element.addEventListener('touchend', function() {
                this.classList.remove('touch-active');
            });
        }
    });
});
