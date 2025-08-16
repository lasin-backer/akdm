
const { pool } = require('../../service/db.service');

async function createAddress(req, res) {

    const {
        Country,
        State,
        District,
        Place,
        House_name,
        House_no,
        Member,
        Pin_code,
        Person_id
    } = req.body;


    const query = `
    INSERT INTO adress
    (Country, State, District, Place, House_name, House_no, Member, Pin_code, Person_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING Adress_id
    `;

    const params = [
        Country,
        State,
        District,
        Place,
        House_name,
        House_no,
        Member,
        Pin_code,
        Person_id
    ];

    try {
        const { rows } = await pool.query(query, params);
        res.status(201).json({ Adress_id: rows[0].adress_id });
    } catch (error) {
        res.status(500).json({ error });
    }
}

async function updateAddress(req, res) {
    const { Adress_id } = req.params;

    const {
        Country,
        State,
        District,
        Place,
        House_name,
        House_no,
        Member,
        Pin_code,
        Person_id
    } = req.body;

    const fields = [];
    const params = [];
    let paramIndex = 1; // PostgreSQL parameters start at $1

    if (Country !== undefined) { fields.push(`Country = $${paramIndex++}`); params.push(Country); }
    if (State !== undefined) { fields.push(`State = $${paramIndex++}`); params.push(State); }
    if (District !== undefined) { fields.push(`District = $${paramIndex++}`); params.push(District); }
    if (Place !== undefined) { fields.push(`Place = $${paramIndex++}`); params.push(Place); }
    if (House_name !== undefined) { fields.push(`House_name = $${paramIndex++}`); params.push(House_name); }
    if (House_no !== undefined) { fields.push(`House_no = $${paramIndex++}`); params.push(House_no); }
    if (Member !== undefined) { fields.push(`Member = $${paramIndex++}`); params.push(Member); }
    if (Pin_code !== undefined) { fields.push(`Pin_code = $${paramIndex++}`); params.push(Pin_code); }
    if (Person_id !== undefined) { fields.push(`Person_id = $${paramIndex++}`); params.push(Person_id); }

    if (fields.length === 0) {
        return res.status(400).json({ error: 'No fields to update' });
    }

    // Add Adress_id as last param for WHERE clause
    params.push(Adress_id);

    const query = `
  UPDATE adress
  SET ${fields.join(', ')}
  WHERE Adress_id = $${paramIndex}
`;

    try {
        const result = await pool.query(query, params);
        if (result.rowCount > 0) {
            res.json({ success: true });
        } else {
            res.status(404).json({ error: 'Address not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }

}
async function deleteAddress(req, res) {
    const { Adress_id } = req.params;
    const query = `DELETE FROM adress WHERE Adress_id = $1`;
    try {
        const result = await pool.query(query, [Adress_id]);
        if (result.rowCount > 0) {
            res.json({ success: true });
        } else {
            res.status(404).json({ error: 'Address not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function listAddress(req, res) {
    const { page = 1, limit = 10, search = '', sortBy = 'Adress_id', sortOrder = 'asc' } = req.query;
    const offset = (page - 1) * limit;
    let query = `SELECT * FROM adress`;
    const params = [];
    let paramIndex = 1;

    if (search) {
        query += ` WHERE Country ILIKE $${paramIndex} OR State ILIKE $${paramIndex + 1} OR District ILIKE $${paramIndex + 2} OR Place ILIKE $${paramIndex + 3} OR House_name ILIKE $${paramIndex + 4} OR House_no ILIKE $${paramIndex + 5}`;
        const searchParam = `%${search}%`;
        params.push(searchParam, searchParam, searchParam, searchParam, searchParam, searchParam);
        paramIndex += 6;
    }

    query += ` ORDER BY ${sortBy} ${sortOrder === 'desc' ? 'DESC' : 'ASC'} LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(Number(limit), Number(offset));

    try {
        const { rows } = await pool.query(query, params);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function getSingleAddress(req, res) {
    const { Adress_id } = req.params;
    const query = `SELECT * FROM adress WHERE Adress_id = $1`;
    try {
        const { rows } = await pool.query(query, [Adress_id]);
        if (rows[0]) {
            res.json(rows[0]);
        } else {
            res.status(404).json({ error: 'Address not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports.updateAddress = updateAddress;
module.exports.deleteAddress = deleteAddress;
module.exports.listAddress = listAddress;
module.exports.getSingleAddress = getSingleAddress;
module.exports.createAddress = createAddress;
