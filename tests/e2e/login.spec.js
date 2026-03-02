import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { Popup, Toast } from '../pages/Components'
import { MoviesPage } from '../pages/MoviesPage'

/** @type {import('../pages/LoginPage').LoginPage} */
let loginPage
/** @type {import('../pages/Components').Popup} */
let popup
/** @type {import('../pages/MoviesPage').MoviesPage} */
let moviesPage

test.beforeEach(({ page }) => {
  loginPage = new LoginPage(page)
  popup = new Popup(page)
  moviesPage = new MoviesPage(page)
})

test('Deve logar como administrador', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('admin@zombieplus.com', 'pwd123')
  await moviesPage.isLoggedIn('Admin')
})

test('Nao deve logar quando a senha estiver incorreta', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('admin@zombieplus.com', '21121')
  const message =
    'Ocorreu um erro ao tentar efetuar o login. Por favor, verifique suas credenciais e tente novamente.'
  await popup.haveText(message)
})

test('Nao deve logar quando o email é invalido', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('rodrigo@.com', '21121')
  await loginPage.alertHaveText('Email incorreto')
})

test('Nao deve logar quando o email nao é preenchido', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('', '21121')
  await loginPage.alertHaveText('Campo obrigatório')
})

test('Nao deve logar quando a senha nao é preenchida', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('rodrigo@gmail.com', '')
  await loginPage.alertHaveText('Campo obrigatório')
})

test('Nao deve logar quando a senha e o email não sao preenchidos', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('', '')
  await loginPage.alertHaveText(['Campo obrigatório', 'Campo obrigatório'])
})
