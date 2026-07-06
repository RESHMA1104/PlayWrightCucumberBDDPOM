import { basePage } from "./basePage";

export class HomePage extends basePage{
    private loginLink="//a[normalize-space()='Signup / Login']"
    async clickLogin(){
        await this.click(this.loginLink)
    }
}