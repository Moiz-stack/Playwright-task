exports.logout = class logout{
    constructor(page) {
        this.page = page;
        this.logoutButton = page.getByRole('link', { name: 'Log Out' });
    }
    async logout() {
        await this.logoutButton.click();
    }
}
