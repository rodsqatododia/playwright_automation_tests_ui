const { Pool } = require('pg')

const dbConfig = {
  host: 'db.pfncuvmmzphkquxwehso.supabase.co',
  user: 'postgres',
  password: 'gSTLN7xSkTIXQPAp',
  database: 'postgres',
  port: 5432,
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
