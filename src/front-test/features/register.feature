# ==========================================================
# Casos de Prueba - Registro de Usuario (Cira Marcos)
#
# 1. Submit con todos los campos vacíos (negativo)
# 2. Email con formato inválido (negativo)
# 3. Password y confirmación no coinciden (negativo)
# 4. Envío sin aceptar Privacy Policy (negativo)
# 5. Registro exitoso con todos los campos completos (positivo)
# ==========================================================

@Register @Smoke @Regression
Feature: Account Registration - LambdaTest Playground

  Background:
    Given the user navigates to the registration page

  @Negative @RequiredFields
  Scenario: Submit with all fields empty
    When the user submits the registration form without filling any fields
    Then validation messages should appear for all required fields

  @Negative @EmailFormat
  Scenario: Invalid email format
    When the user fills the registration form with the following data:
      | First Name       | Cira          |
      | Last Name        | Marcos        |
      | E-Mail           | invalid@      |
      | Telephone        | +54 11 5555   |
      | Password         | QaTest123!    |
      | Password Confirm | QaTest123!    |
      | Subscribe        | No            |
    And the user accepts the Privacy Policy
    And the user submits the registration form
    Then an error message should appear indicating an invalid email format

  @Negative @PasswordMismatch
  Scenario: Password and confirmation do not match
    When the user fills the registration form with the following data:
      | First Name       | Cira          |
      | Last Name        | Marcos        |
      | E-Mail           | qa.mismatch@mailinator.com |
      | Telephone        | +54 11 5555   |
      | Password         | QaTest123!    |
      | Password Confirm | QaTest321!    |
      | Subscribe        | No            |
    And the user accepts the Privacy Policy
    And the user submits the registration form
    Then an error message should appear indicating that the password confirmation does not match

  @Negative @PrivacyPolicy
  Scenario: Submit without accepting Privacy Policy
    When the user fills the registration form with the following data:
      | First Name       | Cira          |
      | Last Name        | Marcos        |
      | E-Mail           | qa.nopp@mailinator.com |
      | Telephone        | +54 11 5555   |
      | Password         | QaTest123!    |
      | Password Confirm | QaTest123!    |
      | Subscribe        | No            |
    And the user submits the registration form
    Then an error message should appear indicating that the Privacy Policy must be accepted

  @Positive @Smoke
  Scenario: Successful registration with all fields completed
    When the user fills the registration form with the following data:
      | First Name       | Cira          |
      | Last Name        | Marcos        |
      | E-Mail           | qa.success@mailinator.com |
      | Telephone        | +54 11 5555   |
      | Password         | QaTest123!    |
      | Password Confirm | QaTest123!    |
      | Subscribe        | Yes           |
    And the user accepts the Privacy Policy
    And the user submits the registration form
    Then the account should be created and the success message "Your Account Has Been Created!" should be displayed
