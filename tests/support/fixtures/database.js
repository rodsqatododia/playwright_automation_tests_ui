const { Pool } = require('pg')
require('dotenv').config()

const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT,
}

export async function executeSQL(sqlScript) {
  try {
    const pool = new Pool(dbConfig)
    const client = await pool.connect()
    const result = await client.query(sqlScript)
    console.log(result.rows)
  } catch (error) {
    console.log('Erro ao executar sql ' + error)
  }
}
