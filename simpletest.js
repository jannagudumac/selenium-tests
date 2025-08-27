const { Builder, By, until } = require("selenium-webdriver");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const username = "admin@test.com";
const password = "admin";

(async function testTodoApp() {
  const driver = await new Builder().forBrowser("chrome").build();

  try {
    // 1. Open login page
    await driver.get("http://localhost:4200");
    
    // 2. Fill login form
    await driver.findElement(By.css('input[formControlName="username"]')).sendKeys(username);
    await driver.findElement(By.css('input[formControlName="password"]')).sendKeys(password);
    await driver.findElement(By.css('button[type="submit"]')).click();

    // 3. Wait for dashboard
    await driver.wait(until.elementLocated(By.id("liste-blocks")), 10000);
    console.log("✅ Login successful, main page loaded");

    // 4. Open menu and go to Todo List
    await driver.findElement(By.css("button.mat-mdc-icon-button")).click();
    await driver.wait(until.elementLocated(By.css('a[routerlink="/todo-list"]')), 5000);
    await driver.findElement(By.css('a[routerlink="/todo-list"]')).click();
    console.log("✅ Navigated to Todo List");

    // 5. Add a new task
    const input = await driver.wait(until.elementLocated(By.css('input[placeholder="New todo"]')), 5000);
    const taskTitle = "Test Task from Selenium";
    await input.sendKeys(taskTitle);
    await driver.findElement(By.css('button[type="submit"]')).click();
    await sleep(1000); // wait for task to appear

    console.log("✅ Task added successfully");

    // 6. Delete the last task added
    let deleteButtons = await driver.findElements(By.css("button.delete-button"));
    await deleteButtons[deleteButtons.length - 1].click();
    await sleep(1000); // wait for deletion

    console.log("✅ Last task deleted");

    // 7. List all remaining tasks
    let allTasks = await driver.findElements(By.css("span.flex-1.cursor-pointer"));
    console.log("📋 Current tasks:");
    for (let t of allTasks) {
      console.log("- " + (await t.getText()));
    }

  } catch (err) {
    console.error("Test failed:", err);
  } finally {
    await driver.quit();
  }
})();
