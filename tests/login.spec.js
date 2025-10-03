
const { test, expect } = require("@playwright/test");
const { POManager } = require("../page-objects/POManager");
const dataSet = JSON.parse(JSON.stringify(require("../DATA.json/Login.json")));



for(let i = 0; i < dataSet.length; i++) {
  
  test("Validication Check", async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.ValidationCheck(dataSet[i].username, dataSet[i].password);
    await loginPage.ValidationCheck
  });

   test("empty username,", async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.ValidationCheck(dataSet[i].username, dataSet[i].password);
    await loginPage.ValidationCheck
  });

  
   test("positive case", async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.ValidationCheck(dataSet[i].username, dataSet[i].password);
    await loginPage.ValidationCheck
    const dashboardTitle = await page.title();
    expect(dashboardTitle).toBe("DeepView | Predictive maintenance & energy analytics");
  });



}
