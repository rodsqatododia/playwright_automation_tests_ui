import { expect } from "@playwright/test";

export class MoviesPage {

    constructor(page) {
        this.page = page

        //Locators
        this.registerLink = this.page.locator('a[href$=register]')
        this.inputTitle = this.page.locator('input[name=title]')
        this.inputOverview = this.page.locator('textarea[name=overview]')
        this.selectIndicatorCompany = this.page.locator('#select_company_id .react-select__indicator')
        this.selectoption = this.page.locator('.react-select__option')
        this.selectIndicatorYear = this.page.locator('#select_year .react-select__indicator')
    }

async isLoggedIn() {
   await this.page.waitForLoadState('networkidle')
   await expect(this.page).toHaveURL(/.*admin/)
 }
 
 async create(title ,overview, company, release_year) {
    await this.registerLink.click()
    await this.inputTitle.fill(title)
    await this.inputOverview.fill(overview)
    await this.selectIndicatorCompany.click()
    await this.selectoption.filter( {hasText: company}).click()
    await this.selectIndicatorYear.click()
    await this.selectoption.filter( {hasText: release_year}).click()
    await this.page.getByRole('button' , {name : 'Cadastrar'}).click()

    

 }
}
