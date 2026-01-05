exports.HomePage = class HomePage {
  constructor(page) {
    this.page = page;
    this.registrationLink = page.getByRole('link', { name: 'Register' });
    this.transferFundsLink = page.getByRole('link', { name: 'Transfer Funds' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async goToRegistration() {
    await this.registrationLink.click();
  }
  
  async gotoTransferFundsPage() {
    await this.transferFundsLink.click();
  }
}
