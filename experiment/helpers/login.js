const { By, until } = require("selenium-webdriver");

async function login(driver, usernameValue, passwordValue) {
  await driver.get(process.env.APP_URL || "http://localhost:4200/");

  // Wait for username input
  const username = await driver.wait(
    until.elementLocated(By.css('input[formcontrolname="username"]')),
    10000
  );
  await driver.wait(until.elementIsVisible(username), 5000);
  await username.clear();
  await username.sendKeys(usernameValue);

  // Wait for password input
  const password = await driver.wait(
    until.elementLocated(By.css('input[formcontrolname="password"]')),
    10000
  );
  await driver.wait(until.elementIsVisible(password), 5000);
  await password.clear();
  await password.sendKeys(passwordValue);

  // Wait for login button to be visible and enabled
  const loginBtn = await driver.wait(
    until.elementLocated(By.css("button[type='submit']")),
    10000
  );
  await driver.wait(until.elementIsVisible(loginBtn), 5000);
  await driver.wait(until.elementIsEnabled(loginBtn), 5000);

  // Safe click
  await loginBtn.click();

  // Wait until redirected
  await driver.wait(until.urlContains("/"), 10000);
}

module.exports = { login };
