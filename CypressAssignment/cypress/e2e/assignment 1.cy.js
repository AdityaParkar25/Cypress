
// Assignment 1: Basic Setup and Navigation
// Tasks:
// Install Cypress in your project.
// Write a test to visit a webpage and verify its title.



describe('Page Title Test Suite', () => {


    // Test Case 1- Home page title check 
    it('Test Case 1- Practice page title check', () => {

        // step 1- Practice page navigation 
        cy.visit('https://practicetestautomation.com/practice/')

        // step 2 - Validate for the home page title check 
        // Expected Title - "Practice | Practice Test Automation"
        cy.title().should('includes', 'Practice | Practice Test Automation')

    })

})

