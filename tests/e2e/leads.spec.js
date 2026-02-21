// @ts-check
import { test, expect } from '@playwright/test'
import { LandingPage } from '../pages/LandingPage'
import { Toast } from '../pages/Components'
import { faker } from '@faker-js/faker'

/** @type {import('../pages/LandingPage').LandingPage} */
let landingPage
/** @type {import('../pages/Components').Toast} */
let toast

test.beforeEach(async ({ page }) => {
  landingPage = new LandingPage(page)
  toast = new Toast(page)
})

test('Deve cadastrar um lead na fila de espera', async ({ page }) => {
  const randomName = faker.person.fullName()
  const randomEmail = faker.internet.email()

  await landingPage.visit()
  await landingPage.openModal()
  await landingPage.submitLeadForm(randomName, randomEmail)
  await toast.containText(
    'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato!',
  )

  //await page.waitForTimeout(10000)
})

test('Nao deve cadastrar um lead com email duplicado', async ({ page, request }) => {
  const randomName = faker.person.fullName()
  const randomEmail = faker.internet.email()

  const newLead = await request.post('http://localhost:3333/leads', {
    data: {
      name: randomName,
      email: randomEmail,
    },
  })

  expect(newLead.ok()).toBeTruthy()

  await landingPage.visit()
  await landingPage.openModal()
  await landingPage.submitLeadForm(randomName, randomEmail)
  await toast.containText(
    'O endereço de e-mail fornecido já está registrado em nossa fila de espera.',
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
