**Reporing Allure**
Run this command in your project's terminal to install Allure reporting dependencies:

**npm install --save-dev allure-playwright allure-commandline**

PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> npm install --save-dev allure-playwright allure-commandline

added 7 packages, and audited 29 packages in 10s

3 packages are looking for funding
run `npm fund` for details

1 high severity vulnerability

Some issues need review, and may require choosing
a different dependency.

Run `npm audit` for details.
PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures>

Go to **package.json**
"allure-commandline": "^2.46.2",
"allure-playwright": "^3.16.0"

**What gets installed?**
_allure-playwright_ – Integrates Allure reporting with Playwright tests.

_allure-commandline _– Generates and serves Allure HTML reports.

# 🎯 Playwright Allure Report Setup – Notes

> **Objective:** Integrate Allure Reports with Playwright to generate and view detailed test execution reports.

---

## 1. 📦 Install Allure Dependencies

Run the following command in your project terminal:

```bash
npm install --save-dev allure-playwright allure-commandline
```

### Package Explanation

| Package                | Purpose                                                |
| ---------------------- | ------------------------------------------------------ |
| **allure-playwright**  | Integrates Allure reporting with Playwright.           |
| **allure-commandline** | Provides commands to generate and open Allure reports. |

---

## 2. ⚙️ Update playwright.config.ts

Add the Allure reporter configuration inside your Playwright configuration file.

```typescript
reporter: [
  ["list"],
  ["html", { outputFolder: "reports/html-report", open: "never" } ],
  ["allure-playwright", { outputFolder: "allure-results", suiteTitle: true }],
],
```

### Explanation of Reporters

| Configuration         | Purpose                                              |
| --------------------- | ---------------------------------------------------- |
| **list**              | Displays test execution results in the terminal.     |
| **html**              | Generates the Playwright HTML report.                |
| **outputFolder**      | Specifies where the HTML report is stored.           |
| **open: "never"**     | Prevents the HTML report from opening automatically. |
| **allure-playwright** | Generates Allure test result data.                   |
| **allure-results**    | Folder where Allure result files are stored.         |
| **suiteTitle: true**  | Displays suite titles in the Allure report.          |

> 💡 **Important:** Playwright supports multiple reporters simultaneously.

---

## 3. 📝 Add Scripts to package.json

Add the following scripts inside the `scripts` section:

```json
"scripts": {
  "test": "npx playwright test",
  "test:headed": "npx playwright test --headed",
  "test:chrome": "npx playwright test --project=chromium",
  "allure:generate": "npx allure generate allure-results --clean -o allure-report",
  "allure:open": "npx allure open allure-report",
  "allure:report": "npm run allure:generate && npm run allure:open",
  "allure:clean": "rm -rf allure-results allure-report"
}
```

### Explanation of npm Scripts

| Command                   | Purpose                                               |
| ------------------------- | ----------------------------------------------------- |
| `npm test`                | Runs Playwright tests in headless mode.               |
| `npm run test:headed`     | Runs tests with the browser UI visible.               |
| `npm run test:chrome`     | Runs tests using Chromium.                            |
| `npm run allure:generate` | Generates the Allure HTML report.                     |
| `npm run allure:open`     | Opens the generated Allure report.                    |
| `npm run allure:report`   | Generates and opens the Allure report in one command. |
| `npm run allure:clean`    | Deletes previous Allure results and reports.          |

> ⚠️ **Windows Note:** The `rm -rf` command is not supported in the standard Windows Command Prompt.
>
> For Windows, use:
>
> ```json
> "allure:clean": "npx rimraf allure-results allure-report"
> ```
>
> Install rimraf first:
>
> ```bash
> npm install --save-dev rimraf
> ```

---

## 4. 🚀 Execution Workflow

Follow these steps whenever you want to generate an Allure report.

### Step 1: Install Dependencies

```bash
npm install --save-dev allure-playwright allure-commandline
```

### Step 2: Execute Playwright Tests

```bash
npm test
```

### Step 3: Generate Allure Report

```bash
npm run allure:generate
```

### Step 4: Open Allure Report

```bash
npm run allure:open
```

---

## 5. 📁 Important Folders

| Folder                  | Purpose                                   |
| ----------------------- | ----------------------------------------- |
| **allure-results**      | Stores raw Allure test execution results. |
| **allure-report**       | Stores the generated Allure HTML report.  |
| **reports/html-report** | Stores the Playwright HTML report.        |

---

## 6. ⭐ Quick Revision Notes

Remember these important points:

- **Playwright** supports multiple reporters simultaneously.
- **Allure** is used for detailed test execution reporting.
- **allure-results** contains raw test results.
- **allure-report** contains the generated HTML report.
- **allure:generate** generates the report.
- **allure:open** opens the report.
- **allure:report** performs both operations in sequence.

---

## 7. 🔥 Most Important Command

```bash
npm run allure:report
```

> **Remember:** This command generates the Allure report and opens it automatically.

---

**End of Notes – Playwright Allure Reporting**

Goto any spec.ts
import * as allure  from 'allure-js-commons'
inside the test() need to add required information
await allure.suite("Login Tests");
    await allure.severity("critical");
    await allure.feature("Authentication");
    await allure.story("Valid Login");
    await allure.description("Verify user can login with valid credentials");
============
Reporting labs
---------------
https://github.com/naveenautomationlabs/reporting-labs

    npm i -D reporting-labs@latest
    S C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> npm i -D reporting-labs@latest

added 1 package, and audited 30 packages in 4s

4 packages are looking for funding
  run `npm fund` for details

1 high severity vulnerability

Some issues need review, and may require choosing
a different dependency.

Run `npm audit` for details.
PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> 

package.json
==============
 "devDependencies": {
    "@playwright/test": "^1.66.0",
    "@types/node": "^26.6.12",
    "allure-commandline": "^2.46.2",
    "allure-playwright": "^3.16.0",
    "reporting-labs": "^0.6.26"
  },
  
PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> npx reporting-labs init
npm notice run opencartdec2026 - Fixtures@1.0.0 npx
npm notice run ^"reporting-labs^" init
Created reporting-labs.config.ts with every option listed. Uncomment what you need.

Now in playwright.config.ts:
  import reportingLabs from './reporting-labs.config';
  reporter: [['list'], ['reporting-labs', reportingLabs]],

Created .vscode/reporting-labs.code-snippets: in VS Code type rlmeta, rltest, rlit or rldescribe and press Tab.
PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> 
