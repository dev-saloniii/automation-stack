export class Login {
  constructor(page) {
    this.page = page;
    this.userName = page.locator('[type="email"]');
    this.password = page.locator('[type="password"]');
    this.signInButton = page.locator('[type="submit"]');
    this.forgetpassowrd = page.locator("text=Forgot Password");
    this.emailvalidtion = page.locator('.mat-mdc-form-field-subscript-wrapper')
    this.passwordvalidation = page.locator('.mat-mdc-form-field-subscript-wrapper')
  }

  async goTo() {
    await this.page.goto("https://rwtestui.azurewebsites.net");
  }
  
  async ValidationCheck(userName, password) {

//both fields are blank
    if (!userName && !password) {
      console.error("username or password is not provided");
      return;
    }
    //both field are filled
    if (userName && password) {
      await this.userName.fill(userName);
      await this.password.fill(password);
     // await input.waitFor({ state: 'visible' });
      await this.signInButton.click();
    }
  

//case 2 empty username 

if(userName && password) 
  console.log("No username provided.");
      await this.userName.fill("");
      await this.password.fill(password);
     // await input.waitFor({ state: 'visible' });
      await this.signInButton.click();

}

async emptyusername(username ,password){
//case 2 empty username 
if(userName && password) 
  console.log("No username provided.");
      await this.userName.fill("");
      await this.password.fill(password);
     // await input.waitFor({ state: 'visible' });
      await this.signInButton.click();

}


async positive_respones(username ,password){
//case 3 positive_respones
if(userName && password) 
  console.log("Correct Username and Password.");
      await this.userName.fill(username);
      await this.password.fill(password);
     // await input.waitFor({ state: 'visible' });
      await this.signInButton.click();


}
} 

