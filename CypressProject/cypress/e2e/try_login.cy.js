
require('cypress-xpath');
describe("Try to Login", () => {

    it("Login functionality", () => {

        // navigate the website
        cy.visit("https://www.saucedemo.com/");

        // find the username field and enter data
        //cy.get('#user-name').type('standard_user'); // using id as locator
        cy.xpath('//*[@id="user-name"]').type('standard_user'); // using xpath as locator

        // find the password field and enter data
        cy.get('#password').type('secret_sauce');

        // find the login button and click it
        //cy.contains('login-button').click();


    })


})
