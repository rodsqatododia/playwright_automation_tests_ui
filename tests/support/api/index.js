require('dotenv').config()
import { expect } from '@playwright/test'

export class Api {
  constructor(request) {
    this.baseAPI = process.env.BASE_API
    this.request = request
    this.token = undefined
  }

  async setToken() {
    const responseLogin = await this.request.post(this.baseAPI + '/sessions', {
      data: {
        email: 'admin@zombieplus.com',
        password: 'pwd123',
      },
    })
    expect(responseLogin.ok()).toBeTruthy()
    const responseBody = await responseLogin.json()
    this.token = 'Bearer ' + responseBody.token
  }

  async getCompanyIdByName(company) {
    const responseCompany = await this.request.get(this.baseAPI + '/companies', {
      headers: {
        Authorization: this.token,
      },
      params: {
        name: company,
      },
    })

    expect(responseCompany.ok()).toBeTruthy()
    const body = await responseCompany.json()

    return body.data[0].id
  }

  async postMovie(movie) {
    const companyId = await this.getCompanyIdByName(movie.company)

    const responseMovie = await this.request.post(this.baseAPI + '/movies', {
      headers: {
        Authorization: this.token,
      },
      multipart: {
        title: movie.title,
        overview: movie.overview,
        company_id: companyId,
        release_year: String(movie.release_year),
        featured: String(movie.featured),
      },
    })
    expect(responseMovie.ok()).toBeTruthy()
    console.log(responseMovie)
  }

  async postLead(nameuser, emailuser) {
    const newLead = await this.request.post(this.baseAPI + '/leads', {
      data: {
        name: nameuser,
        email: emailuser,
      },
    })

    expect(newLead.ok()).toBeTruthy()
  }
}
