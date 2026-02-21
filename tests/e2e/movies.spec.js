import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { Toast } from '../pages/Components'
import { MoviesPage } from '../pages/MoviesPage'
const data = require ('../../tests/support/fixtures/movies.json')
import { executeSQL } from '../support/fixtures/database.js'

/** @type {import('../pages/LoginPage').LoginPage} */
let loginPage
/** @type {import('../pages/Components').Toast} */
let toast
/** @type {import('../pages/MoviesPage').MoviesPage} */
let moviesPage

test.beforeEach(({ page }) => {
  loginPage = new LoginPage(page)
  toast = new Toast (page)
  moviesPage = new MoviesPage(page)
})

test('Devo pode cadastrar um novo filme preenchendo os campos obrigatorios', async ({ page }) => {
  
  const movie = data.create
  await executeSQL(`delete from movies where title = '${movie.title}'`)

  await loginPage.visit()
  await loginPage.submit('admin@zombieplus.com', 'pwd123')
  await moviesPage.isLoggedIn()
 
  await moviesPage.create(movie.title , movie.overview , movie.company, movie.release_year)
  await toast.containText('Cadastro realizado com sucesso!')
})
