
// Assignment 2: Interacting with Form Elements
// Tasks:
// Write a test to fill out a form and submit it.
// Verify that the form submission was successful.

require('cypress-xpath')
describe("Form Fill Test Suite", () => {

    it('Verify the User form', () => {

        cy.visit("https://dd-demo-tau.vercel.app/register.html");

        
        // enter username
        cy.xpath('//input[@id="userName"]').type('Light_Yagami');


        // enter email
        cy.xpath('//input[@id="userEmail"]').type('light.yagami@anime.com');


        // enter password 
        cy.xpath('//input[@id="password"]').type('Light@1234');


        // click Register
        cy.contains('button','Register').click();

    })
})

