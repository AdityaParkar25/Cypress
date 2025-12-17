
// Assignment 4: Testing Dropdown Functionality
// Tasks:
// Visit a Page with a Dropdown Menu: Navigate to a webpage that contains at least one dropdown menu.
// Select an Option from the Dropdown: Write a test that selects an option from a dropdown menu.
// Verify the Selected Option: Ensure that the selected option is correctly reflected in the UI
// (e.g., displayed in the dropdown or a related output).


require('cypress-xpath');

describe("DropDown Interaction", () => {

    
    it("select dropdown option", () => {

        // access the url
        cy.visit("https://dd-demo-tau.vercel.app/web_elements.html");


        cy.contains('7. Dropdown').click()
        cy.wait(3000)


        // select the elements from the dropdown
        cy.get('#dropdownField').select('BMW');
        cy.get('#dropdownMsg').should('have.text', 'Selected Car: BMW');
        cy.xpath('//section[@id="7-dropdown"]').screenshot('First Selection');
        cy.wait(3000);

        cy.get('#dropdownField').select('Audi');
        cy.get('#dropdownMsg').should('have.text', 'Selected Car: Audi');
        cy.xpath('//section[@id="7-dropdown"]').screenshot('Second Selection');
        cy.wait(3000);

        cy.get('#dropdownField').select('Tesla');
        cy.get('#dropdownMsg').should('have.text', 'Selected Car: Tesla');
        cy.xpath('//section[@id="7-dropdown"]').screenshot('Third Selection');
        cy.wait(3000);

    })

})