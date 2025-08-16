const { Pool } = require('pg');
require('dotenv').config();
console.log(process.env.PG_PASSWORD);

const pool = new Pool({
    host: process.env.PG_HOST,
    port: process.env.PG_PORT,
    user: process.env.PG_USER,
    password: process.env.PG_PASSWORD ? String(process.env.PG_PASSWORD) : '',
    database: process.env.PG_DATABASE,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

const initDbConnection = async() => {
    try {
        const client = await pool.connect();
        client.release();
    } catch (err) {
        console.error('Database connection error:', err.stack);
    }
}

pool.on('connect', () => {
    console.log('Connected to the database');
});

pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);  
    process.exit(-1);
})

module.exports = {
    pool,
    initDbConnection
}