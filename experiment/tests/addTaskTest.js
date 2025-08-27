// tests/addTask.test.js
const { Builder, By, until } = require("selenium-webdriver");
const { login } = require("../helpers/login");
const users = require("../users");

async function addTask(driver, taskDescription) {
  // Wait for input field (after we’re on /todo-list)
  const input = await driver.wait(
    until.elementLocated(By.css('input[placeholder="New todo"]')),
    10000
  );
  await driver.wait(until.elementIsVisible(input), 5000);
  await input.clear();
  await input.sendKeys(taskDescription);

  // Click submit button
  const addButton = await driver.findElement(By.css('button[type="submit"]'));
  await driver.wait(until.elementIsEnabled(addButton), 5000);
  await addButton.click();

  // Give time for task to appear
  await driver.sleep(1000);
}

(async function runTests() {
  for (const user of users) {
    const driver = await new Builder().forBrowser("chrome").build();
    try {
      // Step 1: login
      await login(driver, user.email, user.password);

      // Step 2: open the nav menu (hamburger button)
      const menuButton = await driver.wait(
        until.elementLocated(By.css("button.mat-mdc-icon-button")),
        10000
      );
      await driver.wait(until.elementIsVisible(menuButton), 5000);
      await menuButton.click();

      // Step 3: click the "Todo List" nav link
      const todoListLink = await driver.wait(
        until.elementLocated(By.css('a[routerlink="/todo-list"]')),
        10000
      );
      await driver.wait(until.elementIsVisible(todoListLink), 5000);
      await todoListLink.click();

      // Step 4: wait for navigation to /todo-list
      await driver.wait(until.urlContains("/todo-list"), 15000);

      // Step 5: add a task
      await addTask(driver, "Acheter du lait");

      console.log(`${user.role} add task test passed!`);
    } finally {
      await driver.quit();
    }
  }
})();
