# Playwright Automation Testing – Luvwish

## Project Overview
This project uses Playwright and TypeScript to automate tests for the Luvwish e-commerce website. It is a hands-on learning project focused on browser automation and validating website functionality.

## Technologies Used
- Playwright
- TypeScript
- Node.js
- Git and GitHub
- Visual Studio Code

## Test Scenarios
- Verify that the homepage loads successfully
- Verify that the product listing displays the expected product
- Check product details and price
- Verify product image visibility
- Test increasing and decreasing product quantity
- Check that quantity does not go below one
- Test add-to-cart functionality
- Test product search functionality

*Note: Some scenarios may require adjustments depending on website availability or changes to the website.*

## How to Run

Clone this repository and open the project folder in a terminal.

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

View the HTML report:

```bash
npx playwright show-report
```

## Learning Objectives
- Practise browser automation using Playwright
- Learn locators, interactions, and assertions
- Validate e-commerce website functionality
- Manage code using Git and GitHub

## Disclaimer
This is an independent learning project and is not affiliated with Luvwish.
