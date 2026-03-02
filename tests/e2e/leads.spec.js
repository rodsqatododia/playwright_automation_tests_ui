import { test, expect } from '@playwright/test'
import { LandingPage } from '../pages/LandingPage'
import { Popup } from '../pages/Components'
import { faker } from '@faker-js/faker'
import { Api } from '../support/api'
import { executeSQL } from '../support/fixtures/database'

/** @type {import('../pages/LandingPage').LandingPage} */
let landingPage
/** @type {import('../pages/Components').Popup} */
let popup
let api

test.beforeEach(async ({ page, request }) => {
  landingPage = new LandingPage(page)
  popup = new Popup(page)
  api = new Api(request)
})

test.beforeAll(async () => {
  await executeSQL('delete from leads')
})

test('Deve cadastrar um lead na fila de espera', async ({ page }) => {
  const randomName = faker.person.fullName()
  const randomEmail = faker.internet.email()

  await landingPage.visit()
  await landingPage.openModal()
  await landingPage.submitLeadForm(randomName, randomEmail)
  await popup.haveText(
    'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato.',
  )

  //await page.waitForTimeout(10000)
})

test('Nao deve cadastrar um lead com email duplicado', async ({ page, request }) => {
  const randomName = faker.person.fullName()
  const randomEmail = faker.internet.email()
  await api.postLead(randomName,randomEmail)
  await landingPage.visit()
  await landingPage.openModal()
  await landingPage.submitLeadForm(randomName, randomEmail)
  await popup.haveText(
    'Verificamos que o endereço de e-mail fornecido já consta em nossa lista de espera. Isso significa que você está um passo mais perto de aproveitar nossos serviços.',
  )

  //await page.waitForTimeout(10000)
})

test('Nao deve cadastrar quando o email estiver incorreto', async ({ page }) => {
  await landingPage.visit()
  await landingPage.openModal()
  await landingPage.submitLeadForm('Rodrigo', 'Rodrigo.com')
  await landingPage.alertHaveText('Email incorreto')

  //await page.waitForTimeout(10000)
})

test('Não deve ser possivel cadastrar sem preencher o campo nome', async ({ page }) => {
  await landingPage.visit()
  await landingPage.openModal()
  await landingPage.submitLeadForm('', 'Rodrigo.teste@meuteste.com')
  await landingPage.alertHaveText('Campo obrigatório')

  //await page.waitForTimeout(10000)
})

test('Não deve ser possivel cadastrar sem preencher o campo email', async ({ page }) => {
  await landingPage.visit()
  await landingPage.openModal()
  await landingPage.submitLeadForm('Rodrigo', '')
  await landingPage.alertHaveText('Campo obrigatório')

  //await page.waitForTimeout(10000)
})

test('Não deve ser possivel cadastrar sem preencher os campos nome e email', async ({ page }) => {
  await landingPage.visit()
  await landingPage.openModal()
  await landingPage.submitLeadForm('', '')
  await landingPage.alertHaveText(['Campo obrigatório', 'Campo obrigatório'])

  //await page.waitForTimeout(10000)
})
