// Assignment 1: Basic Setup and Navigation
// Tasks:
// Install Cypress in your project.
// Write a test to visit a webpage and verify its title.



describe('Page Title Test Suite', () => {


    // Test Case 1- Home page title check 
    it('Test Case 1- Home page title check', () => {

        // step 1- Home page navigation 
        cy.visit('https://in.linkedin.com/')

        // step 2 - Validate for the home page title check 
        // Expected Title - "LinkedIn India: Log In or Sign Up"
        cy.title().should('includes', 'LinkedIn India: Log In or Sign Up')

    })



    // Test Case 2- Sign up page title check 
    // it('Test Case 2 - Sign up page title check', () => {

    //     // step 1- Register page navigation 
    //     cy.visit('https://www.facebook.com/r.php?entry_point=login')

    //     // step 2 - Validate for the register page title check 
    //     // Expected Title - "Sign up for Facebook"
    //     cy.title().should('includes', 'Sign up for Facebook')

    // })

})
