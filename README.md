# Playwright TypeScript Framework

![Playwright Tests](https://github.com/RashedBarat/playwright-typescript-framework/actions/workflows/playwright.yml/badge.svg)

UI test automation for the [Scripted QA](https://www.scriptedqa.com/) practice site, built with Playwright and TypeScript.

## What it covers

- Login with valid and invalid details, and sign out
- Tables: checking rows, searching and cancelling an order
- Forms: text fields, dropdown, radio buttons, checkboxes, file upload and submit
- Custom dropdown, browser alert and iframe
- Calendar: picking a date by month, year and day
- Mouse actions: click, hover menu, and drag and drop
- Shopping: adding products, checking the total and placing an order

## How it is built

- **Page objects** keep locators and actions in one place
- **Custom fixtures** give each test its page objects
- **Data-driven tests** read from JSON files
- **GitHub Actions** runs the tests on every push to main
- **Saved login** signs in once, and the other tests reuse the session

## Folders

| Folder | What is inside |
|---|---|
| `pages` | Page objects |
| `fixtures` | Custom fixtures |
| `tests` | Test files |
| `test-data` | JSON data and the upload file |

## Run it

```bash
npm ci
npx playwright install chromium
npx playwright test
npx playwright show-report
```