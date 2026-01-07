describe('Automation Exercise - Login', () => {
  it('User should be able to login successfully', () => {

    // 1. Visitar la aplicación
    cy.visit('https://automationexercise.com')

    // 2. Ir a la página de Login
    cy.contains('Signup / Login').click()

    // 3. Validar que estamos en Login
    cy.contains('Login to your account').should('be.visible')

    // 4. Ingresar credenciales
    cy.get('input[data-qa="login-email"]').type('testautomation@mail.com')
    cy.get('input[data-qa="login-password"]').type('123456')

    // 5. Enviar formulario
    cy.get('button[data-qa="login-button"]').click()

    // 6. Validar login exitoso
    cy.contains('Logged in as').should('be.visible')

  })

})