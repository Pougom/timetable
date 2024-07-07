describe("Login spec", () => {
  it("Open", function () {
    cy.visit("http://localhost:8080/login");
  });

  /* ==== Test Created with Cypress Studio ==== */
  it("login and logout", function () {
    cy.visit("http://localhost:8080/login");

    // Login
    cy.get("#standard-basic").clear("ad");
    cy.get("#standard-basic").type("admin");
    cy.get("#standard-adornment-password").clear();
    cy.get("#standard-adornment-password").type("admin");
    cy.get(".MuiButton-root").click();

    // Wait for login redirect
    cy.url({ timeout: 2500 }).should("contain", "/settings");

    // Check if on Settings Page
    cy.get(".MuiButton-root").should("be.visible");
    cy.get(".MuiButton-root").should("have.text", "Logout");

    // Logout
    cy.get(".MuiButton-root").click();

    // Wait for logout redirect
    cy.url({ timeout: 2500 }).should("contain", "/login");

    // Check if on Login Page
    cy.get(".MuiButton-root").should("be.visible");
    cy.get(".MuiButton-root").should("have.text", "Submit");
  });
});
