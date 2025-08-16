// const Joi = require('joi');

// // CREATE TABLE Occupation
// // (
// //   Occupation_id INT          NOT NULL,
// //   Type          varchar(100),
// //   Name          varchar(100),
// //   Person_id     int          NOT NULL,
// //   PRIMARY KEY (Occupation_id)
// // );

// const schCreateOccupation = Joi.object({
//     Type: Joi.string().max(100).required(),
//     Name: Joi.string().max(100).required(),
//     Person_id: Joi.number().integer().required()
// });

// const schUpdateOccupationParam = Joi.object({
//     Occupation_id: Joi.number().integer().required()
// });

// const schUpdateOccupation = Joi.object({
//     Type: Joi.string().max(100),
//     Name: Joi.string().max(100),
//     Person_id: Joi.number().integer()
// });

// const schListOccupation = Joi.object({
//     page: Joi.number().integer().min(1).default(1),
//     limit: Joi.number().integer().min(1).default(10),
//     search: Joi.string().allow(''),
//     sortBy: Joi.string().valid('Type', 'Name', 'Person_id'),
//     sortOrder: Joi.string().valid('asc', 'desc')
// });

// const schGetSingleOccupation = Joi.object({
//     Occupation_id: Joi.number().integer().required()
// });

// const schDeleteOccupation = Joi.object({
//     Occupation_id: Joi.number().integer().required()
// });

// module.exports = {
//     schUpdateOccupationParam,
//     schCreateOccupation,
//     schUpdateOccupation,
//     schListOccupation,
//     schGetSingleOccupation,
//     schDeleteOccupation
// };


const { pool } = require('../../service/db.service');
const Joi = require('joi');
// // CREATE TABLE Occupation
// // (
// //   Occupation_id INT          NOT NULL,
// //   Type          varchar(100),
// //   Name          varchar(100),
// //   Person_id     int          NOT NULL,
// //   PRIMARY KEY (Occupation_id)
// // );
// const schCreateOccupation = Joi.object({
//     Type: Joi.string().max(100).required(),
//     Name: Joi.string().max(100).required(),
//     Person_id: Joi.number().integer().required()
// });

// const schUpdateOccupationParam = Joi.object({
//     Occupation_id: Joi.number().integer().required()
// });

// const schUpdateOccupation = Joi.object({
//     Type: Joi.string().max(100),
//     Name: Joi.string().max(100),
//     Person_id: Joi.number().integer()
// });

// const schListOccupation = Joi.object({
//     page: Joi.number().integer().min(1).default(1),
//     limit: Joi.number().integer().min(1).default(10),
//     search: Joi.string().allow(''),
//     sortBy: Joi.string().valid('Type', 'Name', 'Person_id', 'Occupation_id'),
//     sortOrder: Joi.string().valid('asc', 'desc')
// });

// const schGetSingleOccupation = Joi.object({
//     Occupation_id: Joi.number().integer().required()
// });

// const schDeleteOccupation = Joi.object({
//     Occupation_id: Joi.number().integer().required()
// });

// module.exports = {
//     schUpdateOccupationParam,
//     schCreateOccupation,
//     schUpdateOccupation,
//     schListOccupation,
//     schGetSingleOccupation,
//     schDeleteOccupation
// };


// async function createOccupation(req, res) {
//     const {
//         Type,
//         Name,
//         Person_id
//     } = req.body;

//     const query = `
//     INSERT INTO occupation
//     (Type, Name, Person_id)
//     VALUES ($1, $2, $3)
//     RETURNING Occupation_id
//     `;

//     const params = [
//         Type,
//         Name,
//         Person_id
//     ];

//     try {
//         const { rows } = await pool.query(query, params);
//         res.status(201).json({ Occupation_id: rows[0].occupation_id });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function updateOccupation(req, res) {
//     const { Occupation_id } = req.params;

//     const {
//         Type,
//         Name,
//         Person_id
//     } = req.body;

//     const fields = [];
//     const params = [];
//     let paramIndex = 1;

//     if (Type !== undefined) { fields.push(`Type = $${paramIndex++}`); params.push(Type); }
//     if (Name !== undefined) { fields.push(`Name = $${paramIndex++}`); params.push(Name); }
//     if (Person_id !== undefined) { fields.push(`Person_id = $${paramIndex++}`); params.push(Person_id); }

//     if (fields.length === 0) {
//         return res.status(400).json({ error: 'No fields to update' });
//     }

//     params.push(Occupation_id);

//     const query = `
//       UPDATE occupation
//       SET ${fields.join(', ')}
//       WHERE Occupation_id = $${paramIndex}
//     `;

//     try {
//         const result = await pool.query(query, params);
//         if (result.rowCount > 0) {
//             res.json({ success: true });
//         } else {
//             res.status(404).json({ error: 'Occupation not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function deleteOccupation(req, res) {
//     const { Occupation_id } = req.params;
//     const query = `DELETE FROM occupation WHERE Occupation_id = $1`;
//     try {
//         const result = await pool.query(query, [Occupation_id]);
//         if (result.rowCount > 0) {
//             res.json({ success: true });
//         } else {
//             res.status(404).json({ error: 'Occupation not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function listOccupation(req, res) {
//     const { page = 1, limit = 10, search = '', sortBy = 'Occupation_id', sortOrder = 'asc' } = req.query;
//     const offset = (page - 1) * limit;
//     let query = `SELECT * FROM occupation`;
//     const params = [];
//     let paramIndex = 1;

//     if (search) {
//         query += ` WHERE Type ILIKE $${paramIndex} OR Name ILIKE $${paramIndex + 1}`;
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

// async function getSingleOccupation(req, res) {
//     const { Occupation_id } = req.params;
//     const query = `SELECT * FROM occupation WHERE Occupation_id = $1`;
//     try {
//         const { rows } = await pool.query(query, [Occupation_id]);
//         if (rows[0]) {
//             res.json(rows[0]);
//         } else {
//             res.status(404).json({ error: 'Occupation not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// module.exports.createOccupation = createOccupation;
// module.exports.updateOccupation = updateOccupation;
// module.exports.deleteOccupation = deleteOccupation;
// module.exports.listOccupation = listOccupation;
// module.exports.getSingleOccupation = getSingleOccupation;















const express = require('express');

const router = express.Router();

const {
    createOccupation,
    updateOccupation,
    deleteOccupation,
    listOccupation,
    getSingleOccupation
} = require('./occupation.controller');
const { schCreateOccupation, schUpdateOccupation, schUpdateOccupationParam } = require('./input/occupation.scheme');
const { validateBody, validateParams } = require('../../middleware/validate.middleware');

// Create occupation
router.post(
    '/',
    validateBody(schCreateOccupation),
    createOccupation
);

// Update occupation
router.put(
    '/:Occupation_id',
    validateParams(schUpdateOccupationParam),
    validateBody(schUpdateOccupation),
    updateOccupation
);

// Delete occupation
router.delete(
    '/:Occupation_id',
    validateParams(schUpdateOccupationParam),
    deleteOccupation
);

// List occupations
router.get('/', listOccupation);

// Get single occupation
router.get(
    '/:Occupation_id',
    validateParams(schUpdateOccupationParam),
    getSingleOccupation
);

module.exports = router;
