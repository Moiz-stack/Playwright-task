exports.Registration = class Registration {
    constructor(page){
     this.page=page;

     this.firstName= page.locator('input[id="customer.firstName"]');
     this.lastName = page.locator('input[id="customer.lastName"]');
     this.address =  page.locator('input[id="customer.address.street"]');
     this.city = page.locator('input[id="customer.address.city"]');
     this.state = page.locator('input[id="customer.address.state"]');
     this.zipCode = page.locator('input[id="customer.address.zipCode"]');
     this.phoneNo = page.locator('input[id="customer.phoneNumber"]');
     this.SSN = page.locator('input[id="customer.ssn"]');

        this.username = page.locator('input[id="customer.username"]');
        this.password = page.locator('input[id="customer.password"]');
        this.confirmPassword = page.locator('input[id="repeatedPassword"]');
   
         this.registerButton = page.getByRole('button', { name: 'Register' });
    }

  async userRegistration(userData){

   await this.firstName.fill(userData.firstName);
   await this.lastName.fill(userData.lastName);
   await this.address.fill(userData.address);
   await this.city.fill(userData.city);
   await this.state.fill(userData.state);
   await this.zipCode.fill(userData.zipCode);
    await this.phoneNo.fill(userData.phoneNo);
    await this.SSN.fill(userData.ssn);

    await this.username.fill(userData.username);
    await this.password.fill(userData.password);
    await this.confirmPassword.fill(userData.confirmPassword);
  }

  async clickRegisterButton(){
    await this.registerButton.click();
  }

}