import { _electron as electron } from 'playwright';
import { test, expect, ElectronApplication, Page } from '@playwright/test';

test.describe('Add Connection', async()=>{


let electronApp: ElectronApplication;
let firstWindow: Page;

  test.beforeAll(async () => {
  electronApp = await electron.launch({args: ['.']});
  firstWindow = await electronApp.firstWindow();

 // const appPath = await electronApp.evaluate(async({ app }) => {
   // return app.getAppPath();
  });

 
test('Try Connection', async()=> {

        //electronApp.on('window', async(page) => {
        await firstWindow.title();
        await firstWindow.click('xpath=//*[@id="sidemenu=container"]/a[3]',{delay: 1500})
                   
        });

 test.afterAll(async () => {
  await electronApp.close();
});

});

