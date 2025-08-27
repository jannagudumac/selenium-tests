const { Builder } = require("selenium-webdriver");
const { login } = require("../helpers/login");
const users = require("../users");  

(async function runTests() {
  for (const user of users) {
    const driver = await new Builder().forBrowser("chrome").build();
    try {
      await login(driver, user.email, user.password);
      // Call other tests here, like addTask(driver)
      console.log(`${user.role} login test passed!`);
    } finally {
      await driver.quit();
    }
  }
})();
