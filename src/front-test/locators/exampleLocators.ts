// === Register form locators (exact + fallbacks) ===
export const firstNameInput        = 'input[name="firstname"], #input-firstname, input#firstname';
export const lastNameInput         = 'input[name="lastname"],  #input-lastname,  input#lastname';
export const emailInput            = 'input[name="email"],     #input-email,     input#email';
export const telephoneInput        = 'input[name="telephone"], #input-telephone, input#telephone';
export const passwordInput         = 'input[name="password"],  #input-password,  input#password';
export const passwordConfirmInput  = 'input[name="confirm"],   #input-confirm,   input#confirm';

// Radios de Newsletter (Yes/No)
export const subscribeYes          = 'input[name="newsletter"][value="1"], #input-newsletter-yes';
export const subscribeNo           = 'input[name="newsletter"][value="0"], #input-newsletter-no';

// Checkbox de Privacy Policy
export const privacyPolicyCheckbox = 'input[name="agree"], #input-agree, input#agree';

// Botón Continue/Register
export const continueButton        = 'input[type="submit"][value="Continue"], input[value="Continue"], button[type="submit"], button:has-text("Continue"), input.btn-primary';

// Mensajes de error/warning
export const fieldErrorMsg         = '.text-danger, .invalid-feedback, .error-text';
export const topWarningAlert       = '.alert-danger, .alert-warning';

