describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io')
  })

  /* ==== Test Created with Cypress Studio ==== */
  it('Login/Logout', function() {
    /* ==== Generated with Cypress Studio ==== */
    cy.visit('http://localhost:8080/login');
    cy.get('#standard-basic').clear('ad');
    cy.get('#standard-basic').type('admin');
    cy.get('#standard-adornment-password').clear();
    cy.get('#standard-adornment-password').type('admin{enter}');
    cy.get('.MuiButton-root').click();
    cy.get('.MuiButton-root').click();
    /* ==== End Cypress Studio ==== */
  });

  /* ==== Test Created with Cypress Studio ==== */
  it('Login/Logout', function() {
    /* ==== Generated with Cypress Studio ==== */
    cy.visit('http://localhost:8080/login');
    cy.get('#standard-basic').clear('ad');
    cy.get('#standard-basic').type('admin');
    cy.get('#standard-adornment-password').clear();
    cy.get('#standard-adornment-password').type('admin{enter}');
    cy.get('.MuiButton-root').click();
    cy.get('.MuiButton-root').click();
    /* ==== End Cypress Studio ==== */
  });
})