const { Login } = require("../page-objects/Login");
//const { SLD } = require("../page-objects/SLD");

export class POManager {
  constructor(page) {
    this.page = page;
    this.login = new Login(this.page);
   // this.SLD= new SLD(this.page)

  }
  getLoginPage() {
    return this.login;
  }

//  getSLDPage() {
//    return this.SLD;
//  }
}
