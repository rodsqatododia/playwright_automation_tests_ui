import { expect } from '@playwright/test'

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
    this.alert = this.page.locator('.alert')
    this.loggedUser = this.page.locator('.logged-user')
    this.cover = this.page.locator('input[name=cover]')
    this.reactSwitch = this.page.locator('.featured .react-switch')
  }

  async isLoggedIn(username) {
    await expect(this.loggedUser).toHaveText(`Olá, ${username}`)
  }

  async goForm() {
    await this.registerLink.click()
  }

  async submitForm() {
    await this.page.getByRole('button', { name: 'Cadastrar' }).click()
  }

  async create(movie) {
    await this.goForm()
    await this.inputTitle.fill(movie.title)
    await this.inputOverview.fill(movie.overview)
    await this.selectIndicatorCompany.click()
    await this.selectoption.filter({ hasText: movie.company }).click()
    await this.selectIndicatorYear.click()
    await this.selectoption.filter({ hasText: movie.release_year }).click()
    const inputFile = 'tests/support/fixtures' + movie.cover
    await this.cover.setInputFiles(inputFile)
    const fileName = await this.cover.evaluate((input) => input.files[0].name)
    expect(fileName).toBe(movie.nameFile)
    if (movie.featured) {
      await this.reactSwitch.click()
    }
    await this.submitForm()
  }

  async search(target) {
    await this.page.getByPlaceholder('Busque pelo nome')
    .fill(target)
    await this.page.click('.actions button')
  }

  async tableHave(content) {
  const rows = this.page.getByRole('row')
  await expect(rows).toContainText(content)
  }

  async alertHaveText(target) {
    await expect(this.alert).toHaveText(target)
  }

  async remove(title) {
    await this.page.getByRole('row' , {name : title}).getByRole('button').click()
    await this.page.click('.confirm-removal')
  }
}
