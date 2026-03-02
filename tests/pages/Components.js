import { expect } from "@playwright/test";

export class Popup {

    constructor(page) {
        this.page = page

        //Locators
        this.modal = this.page.locator('.swal2-html-container')
    }

async haveText(message) {
    await expect(this.modal).toHaveText(message)
}


}