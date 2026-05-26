import { Page, Locator } from "@playwright/test";

class LoginPage {
    private page: Page;
    private emailInput: Locator;
    private passwordInput: Locator;
    private submitButton: Locator;
    private errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.submitButton = page.locator('#submit');
        this.errorMessage = page.locator('#error');
    }

    async goto() {
        await this.page.goto('/');
    }

    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }

    async getErrorMessage(): Promise<string> {
        await this.errorMessage.waitFor({ state: 'visible' });
        return this.errorMessage.innerText();
    }

    async isErrorVisible(): Promise<boolean> {
        return this.errorMessage.isVisible();
    }
}

export default LoginPage;
