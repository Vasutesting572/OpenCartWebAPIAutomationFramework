**GITHUB**
Repository url:**https://github.com/Vasutesting572/OpenCartWebAPIAutomationFramework.git**

…or create a new repository on the command line
echo "# OpenCartWebAPIAutomationFramework" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Vasutesting572/OpenCartWebAPIAutomationFramework.git
git push -u origin main
…or push an existing repository from the command line
git remote add origin https://github.com/Vasutesting572/OpenCartWebAPIAutomationFramework.git
git branch -M main
git push -u origin main

**1) create the github repo in the github.com: get the repo URl**
   https://github.com/Vasutesting572/OpenCartWebAPIAutomationFramework.git

**2) add the .gitignore file at the root of the project**

**3) initialize the project with git**
   git init

*PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> pwd*
Path                                         
----                                         
C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures
*PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> git init*
Initialized empty Git repository in C:/Users/A1/Desktop/OpenCartDec2026 -Fixtures/.git/

**4) add the remote url**
git remote add origin https://github.com/Vasutesting572/OpenCartWebAPIAutomationFramework.git
*PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> git remote add origin https://github.com/Vasutesting572/OpenCartWebAPIAutomationFramework.git*
PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures>

**5) git status** (Check the current status)
*PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> git status*
On branch master

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        .gitignore
        .vscode/
        ZDDT.md
        ZGithub.md
        ZReporting.md
        Zapi.md
        Zhelp.md
        logo.png
        package-lock.json
        package.json
        playwright.config.ts
        reporting-labs.config.ts
        src/
        tests/
        tsconfig.json

nothing added to commit but untracked files present (use "git add" to track)
PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> 
**6) git add .**
move the code copy to  the stage /index area

*PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> git add .*
warning: in the working copy of '.gitignore', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of '.vscode/reporting-labs.code-snippets', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'package-lock.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'playwright.config.ts', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'reporting-labs.config.ts', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tsconfig.json', LF will be replaced by CRLF the next time Git touches it
*PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> git status*
On branch master

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
        new file:   .gitignore
        new file:   .vscode/reporting-labs.code-snippets
        new file:   ZDDT.md
        new file:   ZGithub.md
        new file:   ZReporting.md
        new file:   Zapi.md
        new file:   Zhelp.md
        new file:   logo.png
        new file:   package-lock.json
        new file:   package.json
        new file:   playwright.config.ts
        new file:   reporting-labs.config.ts
        new file:   src/api/ApiHelper.ts
        new file:   src/fixtures/apifixtures.ts
        new file:   src/fixtures/pagefixtures.ts
        new file:   src/pages/BasePage.ts
        new file:   src/pages/HomePage.ts
        new file:   src/pages/LoginPage.ts
        new file:   src/pages/ProductInfoPage.ts
        new file:   src/pages/RegistrationPage.ts
        new file:   src/pages/SearchResultsPage.ts
        new file:   src/schema/userschema.json
        new file:   src/testdata/logindata.csv
        new file:   src/testdata/logindata.json
        new file:   src/testdata/opencarttestdata.xlsx
        new file:   src/testdata/product.csv
        new file:   src/utils/CsvHelper.ts
        new file:   src/utils/ExcelHelper.ts
        new file:   src/utils/JsonHelper.ts
        new file:   tests/api/booking.api.spec.ts
        new file:   tests/api/intercept.spec.ts
        new file:   tests/api/spoity.oauth2.spec.ts
        new file:   tests/api/user.api.individual.spec.ts
        new file:   tests/api/user.api.schema.spec.ts
        new file:   tests/api/user.api.spec.ts
        new file:   tests/api/users.api.practice.spec.ts
        new file:   tests/homepage.spec.ts
        new file:   tests/homepagefix.spec.ts
        new file:   tests/loginpage.spec.ts
        new file:   tests/loginpagefix.spec.ts
        new file:   tests/productpage.spec.ts
        new file:   tests/searchpage.spec.ts
        new file:   tsconfig.json

PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> 

**7) git status**

**8) git commit -m "adding framework code"**
PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> git commit -m "adding framework code"
[master (root-commit) b1a4a14] adding framework code
 43 files changed, 2694 insertions(+)
 create mode 100644 .gitignore
 create mode 100644 .vscode/reporting-labs.code-snippets
 create mode 100644 ZDDT.md
 create mode 100644 ZGithub.md
 create mode 100644 ZReporting.md
 create mode 100644 Zapi.md
 create mode 100644 Zhelp.md
 create mode 100644 logo.png
 create mode 100644 package-lock.json
 create mode 100644 package.json
 create mode 100644 playwright.config.ts
 create mode 100644 reporting-labs.config.ts
 create mode 100644 src/api/ApiHelper.ts
 create mode 100644 src/fixtures/apifixtures.ts
 create mode 100644 src/fixtures/pagefixtures.ts
 create mode 100644 src/pages/BasePage.ts
 create mode 100644 src/pages/HomePage.ts
 create mode 100644 src/pages/LoginPage.ts
 create mode 100644 src/pages/ProductInfoPage.ts
 create mode 100644 src/pages/RegistrationPage.ts
 create mode 100644 src/pages/SearchResultsPage.ts
 create mode 100644 src/schema/userschema.json
 create mode 100644 src/testdata/logindata.csv
 create mode 100644 src/testdata/logindata.json
 create mode 100644 src/testdata/opencarttestdata.xlsx
 create mode 100644 src/testdata/product.csv
 create mode 100644 src/utils/CsvHelper.ts
 create mode 100644 src/utils/ExcelHelper.ts
 create mode 100644 src/utils/JsonHelper.ts
 create mode 100644 tests/api/booking.api.spec.ts
 create mode 100644 tests/api/intercept.spec.ts
 create mode 100644 tests/api/spoity.oauth2.spec.ts
 create mode 100644 tests/api/user.api.individual.spec.ts
 create mode 100644 tests/api/user.api.schema.spec.ts
 create mode 100644 tests/api/user.api.spec.ts
 create mode 100644 tests/api/users.api.practice.spec.ts
 create mode 100644 tests/homepage.spec.ts
 create mode 100644 tests/homepagefix.spec.ts
 create mode 100644 tests/loginpage.spec.ts
 create mode 100644 tests/loginpagefix.spec.ts
 create mode 100644 tests/productpage.spec.ts
 create mode 100644 tests/searchpage.spec.ts
 create mode 100644 tsconfig.json