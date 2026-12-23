# Playwright101

An independent Playwright TypeScript project based on the three Playwright102
playground scenarios. This project is not a claim that those scenarios meet a
different certification's requirements.

## What is tested

1. Simple Form Demo: submit `Welcome to TestMu AI` and check the displayed text.
2. Drag & Drop Sliders: change the slider with default value 15 to 95 and check its output.
3. Input Form Submit: check native required-field validation, fill synthetic
   data, select United States, and check the submission confirmation.

`TC-001`, `TC-002` and `TC-003` are local case names, not TestMu Test IDs.

## Prerequisites and local execution

Install Node.js 20 or newer. Open this folder in VS Code and use a PowerShell
terminal in the project root:

```powershell
npm.cmd ci
npx.cmd playwright install chromium
npm.cmd run typecheck
npm.cmd run test:chromium
```

For all three configured browsers, install them with `npx.cmd playwright install`
and run `npm.cmd test`. Open the HTML report with `npm.cmd run test:report`.

## HyperExecute

1. Sign in to TestMu AI and obtain your username and access key. Never share them
   in chat or commit them to Git.
2. Download the Windows CLI into this project's folder:

   ```powershell
   Invoke-WebRequest -Uri "https://downloads.lambdatest.com/hyperexecute/windows/hyperexecute.exe" -OutFile "hyperexecute.exe"
   ```

3. Set credentials in the same PowerShell terminal. The access key is visible
   while typing.

   ```powershell
   $env:LT_USERNAME = Read-Host "TestMu username"
   $env:LT_ACCESS_KEY = Read-Host "TestMu access key"
   ```

4. Run `.\hyperexecute.exe --config hyperexecute.yaml`, then open the job in
   the HyperExecute dashboard. The configuration requests a Linux runner with
   Node 20 and uploads the Playwright report and results as artifacts.
5. Clear the credentials when finished:

   ```powershell
   Remove-Item Env:LT_USERNAME, Env:LT_ACCESS_KEY
   ```

This mode runs Chromium on the HyperExecute runner, not on the TestMu Automation
grid. A job may show **Partially Completed** when no grid session was created,
even if the Playwright command reports all tests passed.

## Optional: TestMu Automation Test IDs

To run separate Chrome sessions on Windows 10 and obtain TestMu Automation
dashboard Test IDs, first run `npm.cmd ci`, then set the two credential variables
as shown above and run:

```powershell
npm.cmd run test:automation
```

Open the **Playwright 101** build in the
[Automation dashboard](https://automation.lambdatest.com/build), open each
session, and copy its Test ID. This is a separate direct-grid run, not a
HyperExecute job. Account permissions, supported browser versions and available
concurrency are required. No cloud run is implied until you actually run it.
