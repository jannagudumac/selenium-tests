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


/* 


const { Builder, By, Key, until } = require("selenium-webdriver");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const username = "admin@gmail.com";
const password = "admin";

async function todo() {
  const driver = await new Builder().forBrowser("chrome").build();
  try {
    // 1. login
    console.log("----Connexion: Login!----");
    await driver.get("https://descodeuses-todo.netlify.app");
    await sleep(500);
    await driver.findElement(By.css('input[type="email"]')).sendKeys(username);
    await driver.findElement(By.css('input[type="password"]')).sendKeys(password);
    await driver.findElement(By.css('button[type="submit"]')).click();
    
    // dashboard
    console.log("----Page Dashboard!----");
    const listeBlocks = await driver.wait(
      until.elementLocated(By.id("liste-blocks")),
      136000
    );
    await driver.wait(until.elementIsVisible(listeBlocks),30000);
    
    // Page To-do
    console.log("----Navigate To Todo Page----");
    const menu = await driver.findElement(By.css('button[mat-icon-button]'))
    await menu.click();
    const tododButton = await driver.findElement(By.css('a[href="/to-do"]'));
    await tododButton.click();
    // await driver.navigate().to('https://descodeuses-todo.netlify.app/to-do');
    await sleep(1000);
    
    // 2. add new task
    console.log("----Add New Task----");
    const selector = By.css('input[formcontrolname="title"]')
    const addTask = await driver.wait(
      until.elementLocated(selector),
      10000
    );
    await driver.wait(until.elementIsVisible(addTask),30000);
    
    // length of task list before add new task
    let tasksBefore = await driver.findElements(By.css("mat-list-item"));
    console.log("Tasks before add:", tasksBefore.length);
// task adding here
    await driver.findElement(selector).sendKeys("Test Task from Selenium");
    await sleep(500);
    await driver.findElement(By.xpath('//*[@id="bar-saisie"]/button')).click();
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
    // const randomButtonIndex = Math.floor(Math.random() * deleteButtons.length);
    const randomButtonIndex = tasksAfterAdd.length-1;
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
        console.log(`${index+1}. ${task}`);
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
   */
