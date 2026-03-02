import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { Popup } from '../pages/Components'
import { MoviesPage } from '../pages/MoviesPage'
const data = require('../../tests/support/fixtures/movies.json')
import { executeSQL } from '../support/fixtures/database.js'
import { Api } from '../support/api/index.js'

/** @type {import('../pages/LoginPage').LoginPage} */
let loginPage
/** @type {import('../pages/Components').Popup} */
let popup
/** @type {import('../pages/MoviesPage').MoviesPage} */
let moviesPage
let api

test.beforeEach(async ({ page, request }) => {
  loginPage = new LoginPage(page)
  popup = new Popup(page)
  moviesPage = new MoviesPage(page)
  api = new Api(request)
})

test.beforeAll(async () => {
  await executeSQL('delete from movies')
})

test('Devo pode cadastrar um novo filme preenchendo os campos obrigatorios', async ({ page }) => {
  const movie = data.create
  await loginPage.visit()
  await loginPage.submit('admin@zombieplus.com', 'pwd123')
  await moviesPage.isLoggedIn('Admin')
  await moviesPage.create(movie)
  await popup.haveText(`O filme '${movie.title}' foi adicionado ao catálogo.`)
})

test('Deve ser póssivel excluir um filme', async ({ page, request }) => {
  const movie = data.remove
  await api.setToken()
  await api.postMovie(movie)
  await loginPage.visit()
  await loginPage.submit('admin@zombieplus.com', 'pwd123')
  await moviesPage.isLoggedIn('Admin')
  await moviesPage.remove(movie.title)
  await popup.haveText('Filme removido com sucesso.')
})

test('Não deve permitir cadastrar um filme duplicado', async ({ page, request }) => {
  const movie = data.duplicado
  await api.setToken()
  await api.postMovie(movie)
  await loginPage.visit()
  await loginPage.submit('admin@zombieplus.com', 'pwd123')
  await moviesPage.isLoggedIn('Admin')
  await moviesPage.create(movie)
  await popup.haveText(
    `O título '${movie.title}' já consta em nosso catálogo. Por favor, verifique se há necessidade de atualizações ou correções para este item.`,
  )
})

test('Não deve cadastrar quando os campos obrigatorios não foram preenchidos', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('admin@zombieplus.com', 'pwd123')
  await moviesPage.isLoggedIn('Admin')
  await moviesPage.goForm()
  await moviesPage.submitForm()
  await moviesPage.alertHaveText([
    'Campo obrigatório',
    'Campo obrigatório',
    'Campo obrigatório',
    'Campo obrigatório',
  ])
})

test('Deve realizar a busca pelo termo zumbie', async ({ page, request }) => {
  const movies = data.search
  await api.setToken()

  for (const m of movies.data) {
    await api.postMovie(m)
  }

  await loginPage.visit()
  await loginPage.submit('admin@zombieplus.com', 'pwd123')
  await moviesPage.isLoggedIn('Admin')
  await moviesPage.search(movies.input)
  await moviesPage.tableHave(movies.outputs)
  
})
