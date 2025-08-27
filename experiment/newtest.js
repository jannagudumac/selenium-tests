const { Builder, By, Key, until } = require("selenium-webdriver");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const username = "admin@test.com";
const password = "admin";

async function todo() {
  const driver = await new Builder().forBrowser("chrome").build();
  try {
    // 1. login
    console.log("----Connexion: Login!----");
    await driver.get("https://todo-front25.netlify.app"); // fixed extra /
    await sleep(500);
    await driver.findElement(By.css('input[formControlName="username"]')).sendKeys(username);
    await driver.findElement(By.css('input[formControlName="password"]')).sendKeys(password);
    await driver.findElement(By.css('button[type="submit"]')).click();

    // dashboard
    console.log("----Page Dashboard!----");
    await driver.wait(until.elementLocated(By.id("liste-blocks")), 10000);
    console.log("✅ Login successful, main page loaded");

    // Page To-do
    console.log("----Navigate To Todo Page----");
    const menu = await driver.findElement(By.css('button[mat-icon-button]'));
    await menu.click();
    const tododButton = await driver.findElement(By.css('a[href="/to-do"]'));
    await tododButton.click();
    // await driver.navigate().to('https://descodeuses-todo.netlify.app/to-do');
    await sleep(1000);

    // 2. add new task
    console.log("----Add New Task----");
    const selector = By.css('input[formcontrolname="title"]');
    const addTask = await driver.wait(
      until.elementLocated(selector),
      10000
    );
    await driver.wait(until.elementIsVisible(addTask), 30000);

    // length of task list before add new task
    let tasksBefore = await driver.findElements(By.css("mat-list-item"));
    console.log("Tasks before add:", tasksBefore.length);

    await driver.findElement(selector).sendKeys("Test Task from Selenium");
    await sleep(500);
    await driver.findElement(By.xpath('//*[@id="bar-saisie"]/button')).click(); // fixed XPath
    await sleep(10000);
    await driver.findElement(selector).clear();

    // length of task list after add new task
    let tasksAfterAdd = await driver.findElements(By.css("mat-list-item"));
    console.log("Tasks after add:", tasksAfterAdd.length);
    if (tasksAfterAdd.length > tasksBefore.length) {
      console.log("----New task added!----");
    } else {
      console.log("----New Task not added!----");
    }
    await sleep(1000);
    console.log("----Add Task done!----");

    // 3. delete Task
    console.log("----Delete Task!----");
    const deleteButtons = await driver.findElements(By.id('delete-button'));
    // const randomButtonIndex = Math.floor(Math.random() * deleteButtons.length); // fixed operator
    const randomButtonIndex = tasksAfterAdd.length - 1;
    console.log(randomButtonIndex);
    await deleteButtons[randomButtonIndex].click();
    await sleep(5000);

    // length of task list after delete task
    let tasksAfterDelete = await driver.findElements(By.css("mat-list-item"));
    console.log("Tasks after delete:", tasksAfterDelete.length);
    if (tasksAfterDelete.length < tasksAfterAdd.length) {
      console.log("----Task deleted!----");
    } else {
      console.log("----Task not deleted!----");
    }
    console.log("----Delete Task done!----");

    // 4. Rest -> List of tasks
    const taskTitles = await driver.findElements(By.id('task-title'));
    for (let index = 0; index < taskTitles.length; index++) {
      const task = await taskTitles[index].getText();
      console.log(`${index + 1}. ${task}`); // fixed template literal
    }

    await sleep(5000);

  } catch (error) {
    console.log(error);
  } finally {
    await driver.quit();
  }
}

if (require.main === module) {
  todo().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
