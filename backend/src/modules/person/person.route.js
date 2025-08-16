const express = require('express');

const router = express.Router();

const { pool } = require('../../service/db.service');


// CREATE TABLE person
// (
//   Person_id     int     NOT NULL,
//   Name          varchar(100) NOT NULL,
//   Date_of_birth DATE    NOT NULL,
//   Gender        BOOLEAN NOT NULL,
//   Blood_group   varchar(100) NOT NULL,
//   Age           INT     NOT NULL,
//   PRIMARY KEY (Person_id)
// );
// const schCreatePerson = Joi.object({
//     Person_id: Joi.number().integer().required(),
//     Name: Joi.string().max(100).required(),
//     Date_of_birth: Joi.date().required(),
//     Gender: Joi.boolean().required(),
//     Blood_group: Joi.string().max(100).required(),
//     Age: Joi.number().integer().required()
// });

// const schUpdatePersonParam = Joi.object({
//     Person_id: Joi.number().integer().required()
// });

// const schUpdatePerson = Joi.object({
//     Name: Joi.string().max(100),
//     Date_of_birth: Joi.date(),
//     Gender: Joi.boolean(),
//     Blood_group: Joi.string().max(100),
//     Age: Joi.number().integer()
// });

// const schListPerson = Joi.object({
//     page: Joi.number().integer().min(1).default(1),
//     limit: Joi.number().integer().min(1).default(10),
//     search: Joi.string().allow(''),
//     sortBy: Joi.string().valid('Person_id', 'Name', 'Date_of_birth', 'Gender', 'Blood_group', 'Age'),
//     sortOrder: Joi.string().valid('asc', 'desc')
// });

// const schGetSinglePerson = Joi.object({
//     Person_id: Joi.number().integer().required()
// });

// const schDeletePerson = Joi.object({
//     Person_id: Joi.number().integer().required()
// });

// module.exports = {
//     schCreatePerson,
//     schUpdatePersonParam,
//     schUpdatePerson,
//     schListPerson,
//     schGetSinglePerson,
//     schDeletePerson
// };

// async function createPerson(req, res) {
//     const {
//         Person_id,
//         Name,
//         Date_of_birth,
//         Gender,
//         Blood_group,
//         Age
//     } = req.body;

//     const query = `
//         INSERT INTO person
//         (Person_id, Name, Date_of_birth, Gender, Blood_group, Age)
//         VALUES ($1, $2, $3, $4, $5, $6)
//         RETURNING Person_id
//     `;

//     const params = [
//         Person_id,
//         Name,
//         Date_of_birth,
//         Gender,
//         Blood_group,
//         Age
//     ];

//     try {
//         const { rows } = await pool.query(query, params);
//         res.status(201).json({ Person_id: rows[0].person_id });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function updatePerson(req, res) {
//     const { Person_id } = req.params;
//     const {
//         Name,
//         Date_of_birth,
//         Gender,
//         Blood_group,
//         Age
//     } = req.body;

//     const fields = [];
//     const params = [];
//     let paramIndex = 1;

//     if (Name !== undefined) { fields.push(`Name = $${paramIndex++}`); params.push(Name); }
//     if (Date_of_birth !== undefined) { fields.push(`Date_of_birth = $${paramIndex++}`); params.push(Date_of_birth); }
//     if (Gender !== undefined) { fields.push(`Gender = $${paramIndex++}`); params.push(Gender); }
//     if (Blood_group !== undefined) { fields.push(`Blood_group = $${paramIndex++}`); params.push(Blood_group); }
//     if (Age !== undefined) { fields.push(`Age = $${paramIndex++}`); params.push(Age); }

//     if (fields.length === 0) {
//         return res.status(400).json({ error: 'No fields to update' });
//     }

//     params.push(Person_id);

//     const query = `
//         UPDATE person
//         SET ${fields.join(', ')}
//         WHERE Person_id = $${paramIndex}
//     `;

//     try {
//         const result = await pool.query(query, params);
//         if (result.rowCount > 0) {
//             res.json({ success: true });
//         } else {
//             res.status(404).json({ error: 'Person not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function deletePerson(req, res) {
//     const { Person_id } = req.params;
//     const query = `DELETE FROM person WHERE Person_id = $1`;
//     try {
//         const result = await pool.query(query, [Person_id]);
//         if (result.rowCount > 0) {
//             res.json({ success: true });
//         } else {
//             res.status(404).json({ error: 'Person not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function listPerson(req, res) {
//     const { page = 1, limit = 10, search = '', sortBy = 'Person_id', sortOrder = 'asc' } = req.query;
//     const offset = (page - 1) * limit;
//     let query = `SELECT * FROM person`;
//     const params = [];
//     let paramIndex = 1;

//     if (search) {
//         query += ` WHERE Name ILIKE $${paramIndex} OR Blood_group ILIKE $${paramIndex + 1}`;
//         const searchParam = `%${search}%`;
//         params.push(searchParam, searchParam);
//         paramIndex += 2;
//     }

//     query += ` ORDER BY ${sortBy} ${sortOrder === 'desc' ? 'DESC' : 'ASC'} LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
//     params.push(Number(limit), Number(offset));

//     try {
//         const { rows } = await pool.query(query, params);
//         res.json(rows);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function getSinglePerson(req, res) {
//     const { Person_id } = req.params;
//     const query = `SELECT * FROM person WHERE Person_id = $1`;
//     try {
//         const { rows } = await pool.query(query, [Person_id]);
//         if (rows[0]) {
//             res.json(rows[0]);
//         } else {
//             res.status(404).json({ error: 'Person not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// module.exports.createPerson = createPerson;
// module.exports.updatePerson = updatePerson;
// module.exports.deletePerson = deletePerson;
// module.exports.listPerson = listPerson;
// module.exports.getSinglePerson = getSinglePerson;

const {
    createPerson,
    updatePerson,
    deletePerson,
    listPerson,
    getSinglePerson
} = require('./person.controller');
const { schCreatePerson, schUpdatePerson, schUpdatePersonParam } = require('./input/person.scheme');
const { validateBody, validateParams } = require('../../middleware/validate.middleware');

// Create person
router.post(
    '/',
    validateBody(schCreatePerson),
    createPerson
);

// Update person
router.put(
    '/:Person_id',
    validateParams(schUpdatePersonParam),
    validateBody(schUpdatePerson),
    updatePerson
);

// Delete person
router.delete(
    '/:Person_id',
    validateParams(schUpdatePersonParam),
    deletePerson
);

// List persons
router.get('/', listPerson);

// Get single person
router.get(
    '/:Person_id',
    validateParams(schUpdatePersonParam),
    getSinglePerson
);

module.exports = router;

