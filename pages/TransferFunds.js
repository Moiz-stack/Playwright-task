exports.TransferFundsPage = class TransferFundsPage {
  constructor(page) {
    this.page = page;
    this.amountInput = page.locator('#amount');
    this.fromAccount = page.locator('#fromAccountId');
    this.toAccount = page.locator('#toAccountId');
    this.transferButton = page.getByRole('button', { name: 'Transfer' });
}
async transferFunds(amount, fromAccountId, toAccountId) {
  await this.amountInput.fill(amount);
  await this.fromAccount.selectOption({ value: fromAccountId });
  await this.toAccount.selectOption({ value: toAccountId });
  await this.transferButton.click();
  await expect(this.page.getByText('Transfer Complete!')).toBeVisible();
}
}