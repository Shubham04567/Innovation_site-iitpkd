
import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DB_URL,
  ssl: { rejectUnauthorized: false }
});


const connectdb = async ()=>{
    try {
        const res = await pool.query('SELECT NOW()')
        console.log('Database Connected Successfully!!! ',res.rows[0]);
    } catch (error) {
        console.log("DB conncetion failed, ",error)
        process.exit(1)
    }
}

export {connectdb,pool}