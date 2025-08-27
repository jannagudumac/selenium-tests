const { By, Key, until } = require("selenium-webdriver");

async function addTask(driver, taskDescription) {
  // Wait for the input field
  const input = await driver.wait(
    until.elementLocated(By.css('input[placeholder="New todo"]')),
    10000
  );
  await driver.wait(until.elementIsVisible(input), 5000);
  await input.clear();
  await input.sendKeys(taskDescription);

  // Click the add button or press Enter
  const addButton = await driver.findElement(By.css('button[type="submit"]'));
  try {
    await addButton.click();
  } catch (err) {
    await input.sendKeys(Key.RETURN);
  }

  // Wait for new task to appear
  await driver.sleep(1000);
}

module.exports = { addTask };
