
// Assignment 3: Testing User Authentication
// Tasks:
// Write a test to log in with valid credentials.
// Verify that the user is redirected to a dashboard page.


require('cypress-xpath');

describe("Login Test Suite", () => {

    it("Open Login Page", () => {

        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    });


    it("Verify user login scenario", () => {

        
        // step 1 - page navigation 
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

        
        // step 2 - enter the username 
        cy.xpath('//input[@name="username"]').type('Admin');


        // step 3 - enter the password
        cy.xpath('//input[@type="password"]').type('admin123');

        // step 4 - click on the login button 
        cy.contains(' Login ').click()


        // Validate whether redirected to a Dashboard
        cy.get('h6').should('contain.text', 'Dashboard')


    });


});
