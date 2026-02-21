import { expect } from "@playwright/test";

export class LandingPage {

constructor(page) {
    this.page = page
}

async visit() {
    
    await this.page.goto('http://localhost:3000/');
}

async openModal() {
    await this.page.getByRole('button', {name : 'Aperte o play... se tiver coragem'}).click()
    await expect(this.page.getByTestId('modal').getByRole('heading')).toHaveText('Fila de espera')
    
}

async submitLeadForm(name, email) {
    await this.page.locator('input[id=name]').fill(name)
    await this.page.locator('#email').fill(email)
    await this.page.locator('//button[text()="Quero entrar na fila!"]').click()
}

async alertHaveText(target) {
  await expect(this.page.locator('.alert')).toHaveText(target)

}
}