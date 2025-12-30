// pages/HomePage.js
class HomePage {
  constructor(page) {
    this.page = page;
  }

  // Navigate to ParaBank homepage
  async goto() {
    await this.page.goto('/');
  }
}
export { HomePage };
