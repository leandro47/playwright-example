# Playwright Tests for Vanilla JS Web App

This project contains Playwright tests for the vanilla JS web app at https://erickwendel.github.io/vanilla-js-web-app-example/

## Setup

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers (Chromium only):
```bash
npx playwright install --with-deps chromium
```

3. Run tests:
```bash
npm test
```

4. View HTML report (after running tests):
```bash
npx playwright show-report
```

## Test Coverage

### Form Submission Tests (`form-submission.spec.js`)
- ✅ Submit form with valid data and verify list update
- ✅ Verify form fields are cleared after successful submission
- ✅ Add multiple items to the list

### Form Validation Tests (`form-validation.spec.js`)
- ✅ Validate empty name field
- ✅ Validate empty ability field
- ✅ Validate both empty fields
- ✅ Trim whitespace from inputs
- ✅ Prevent duplicate submissions
- ✅ Handle special characters in inputs

## Configuration

- **Browser**: Chromium only (for faster CI/CD)
- **Timeout**: 5 seconds
- **Base URL**: https://erickwendel.github.io/vanilla-js-web-app-example/
- **Reporter**: HTML report

## CI/CD

GitHub Actions workflow automatically:
- Sets up Node.js environment
- Installs dependencies
- Installs Chromium browser
- Runs all tests
- Uploads HTML report as artifact on failure

## Project Structure

```
playwrighter/
├── .github/workflows/
│   └── playwright.yml          # GitHub Actions workflow
├── tests/
│   ├── form-submission.spec.js  # Form submission tests
│   └── form-validation.spec.js  # Form validation tests
├── playwright.config.js         # Playwright configuration
├── package.json                 # Node.js dependencies
└── README.md                    # This file
```
