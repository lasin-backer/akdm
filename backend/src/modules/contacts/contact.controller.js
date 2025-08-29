// const Joi = require('joi');


// // CREATE TABLE contacts
// // (
// //   Contacts_id int  NOT NULL,
// //   Type        CHAR,
// //   contacts    CHAR,
// //   Person_id   int  NOT NULL,
// //   PRIMARY KEY (Contacts_id)
// // );



// const schCreateContact = Joi.object({
//     Type: Joi.string().required(),
//     contacts: Joi.string().required(),
//     Person_id: Joi.number().integer().required()
// });

// const schUpdateContactParam = Joi.object({
//     Contacts_id: Joi.number().integer().required()
// });

// const schUpdateContact = Joi.object({
//     Type: Joi.string(),
//     contacts: Joi.string(),
//     Person_id: Joi.number().integer()
// });

// const schListContact = Joi.object({
//     page: Joi.number().integer().min(1).default(1),
//     limit: Joi.number().integer().min(1).default(10),
//     search: Joi.string().allow(''),
//     sortBy: Joi.string().valid('Type', 'contacts', 'Person_id'),
//     sortOrder: Joi.string().valid('asc', 'desc')
// });

// const schGetSingleContact = Joi.object({
//     Contacts_id: Joi.number().integer().required()
// });

// const schDeleteContact = Joi.object({
//     Contacts_id: Joi.number().integer().required()
// });

// module.exports = {
//     schUpdateContactParam,
//     schCreateContact,
//     schUpdateContact,
//     schListContact,
//     schGetSingleContact,
//     schDeleteContact
// };



const { pool } = require('../../service/db.service');

// Create a contact
async function createContact(req, res) {
    const { Type, contacts, Person_id } = req.body;

    const query = `
        INSERT INTO contacts
        (Type, contacts, Person_id)
        VALUES ($1, $2, $3)
        RETURNING Contacts_id
    `;

    const params = [Type, contacts, Person_id];

    try {
        const { rows } = await pool.query(query, params);
        res.status(201).json({ Contacts_id: rows[0].contacts_id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// Update a contact
async function updateContact(req, res) {
    const { Contacts_id } = req.params;
    const { Type, contacts, Person_id } = req.body;

    const fields = [];
    const params = [];
    let paramIndex = 1;

    if (Type !== undefined) { fields.push(`Type = $${paramIndex++}`); params.push(Type); }
    if (contacts !== undefined) { fields.push(`contacts = $${paramIndex++}`); params.push(contacts); }
    if (Person_id !== undefined) { fields.push(`Person_id = $${paramIndex++}`); params.push(Person_id); }

    if (fields.length === 0) {
        return res.status(400).json({ error: 'No fields to update' });
    }

    params.push(Contacts_id);

    const query = `
        UPDATE contacts
        SET ${fields.join(', ')}
        WHERE Contacts_id = $${paramIndex}
    `;

    try {
        const result = await pool.query(query, params);
        if (result.rowCount > 0) {
            res.json({ success: true });
        } else {
            res.status(404).json({ error: 'Contact not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// Delete a contact
async function deleteContact(req, res) {
    const { Contacts_id } = req.params;
    const query = `DELETE FROM contacts WHERE Contacts_id = $1`;
    try {
        const result = await pool.query(query, [Contacts_id]);
        if (result.rowCount > 0) {
            res.json({ success: true });
        } else {
            res.status(404).json({ error: 'Contact not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// List contacts
async function listContact(req, res) {
    const { page = 1, limit = 10, search = '', sortBy = 'Contacts_id', sortOrder = 'asc' } = req.query;
    const offset = (page - 1) * limit;
    let query = `SELECT * FROM contacts`;
    const params = [];
    let paramIndex = 1;

    if (search) {
        query += ` WHERE Type ILIKE $${paramIndex} OR contacts ILIKE $${paramIndex + 1}`;
        const searchParam = `%${search}%`;
        params.push(searchParam, searchParam);
        paramIndex += 2;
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

// Get a single contact
async function getSingleContact(req, res) {
    const { Contacts_id } = req.params;
    const query = `SELECT * FROM contacts WHERE Contacts_id = $1`;
    try {
        const { rows } = await pool.query(query, [Contacts_id]);
        if (rows[0]) {
            res.json(rows[0]);
        } else {
            res.status(404).json({ error: 'Contact not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports.createContact = createContact;
module.exports.updateContact = updateContact;
module.exports.deleteContact = deleteContact;
module.exports.listContact = listContact;
module.exports.getSingleContact = getSingleContact;
