// CREATE TABLE family
// (
//   Family_id INT  NOT NULL,
//   Character CHAR NOT NULL,
//   Person_id int  NOT NULL,
//   PRIMARY KEY (Family_id)
// );









// const Joi = require('joi');

// const schCreateFamily = Joi.object({
//     Character: Joi.string().required(),
//     Person_id: Joi.number().integer().required()
// });

// const schUpdateFamilyParam = Joi.object({
//     Family_id: Joi.number().integer().required()
// });

// const schUpdateFamily = Joi.object({
//     Character: Joi.string(),
//     Person_id: Joi.number().integer()
// });

// const schListFamily = Joi.object({
//     page: Joi.number().integer().min(1).default(1),
//     limit: Joi.number().integer().min(1).default(10),
//     search: Joi.string().allow(''),
//     sortBy: Joi.string().valid('Character', 'Person_id'),
//     sortOrder: Joi.string().valid('asc', 'desc')
// });

// const schGetSingleFamily = Joi.object({
//     Family_id: Joi.number().integer().required()
// });

// const schDeleteFamily = Joi.object({
//     Family_id: Joi.number().integer().required()
// });

// module.exports = {
//     schUpdateFamilyParam,
//     schCreateFamily,
//     schUpdateFamily,
//     schListFamily,
//     schGetSingleFamily,
//     schDeleteFamily
// };


// const { pool } = require('../../service/db.service');

// async function createFamily(req, res) {
//     const {
//         Character,
//         Person_id
//     } = req.body;

//     const query = `
//         INSERT INTO family
//         (Character, Person_id)
//         VALUES ($1, $2)
//         RETURNING Family_id
//     `;

//     const params = [
//         Character,
//         Person_id
//     ];

//     try {
//         const { rows } = await pool.query(query, params);
//         res.status(201).json({ Family_id: rows[0].family_id });
//     } catch (error) {
//         res.status(500).json({ error });
//     }
// }

// async function updateFamily(req, res) {
//     const { Family_id } = req.params;

//     const {
//         Character,
//         Person_id
//     } = req.body;

//     const fields = [];
//     const params = [];
//     let paramIndex = 1;

//     if (Character !== undefined) { fields.push(`Character = $${paramIndex++}`); params.push(Character); }
//     if (Person_id !== undefined) { fields.push(`Person_id = $${paramIndex++}`); params.push(Person_id); }

//     if (fields.length === 0) {
//         return res.status(400).json({ error: 'No fields to update' });
//     }

//     params.push(Family_id);

//     const query = `
//         UPDATE family
//         SET ${fields.join(', ')}
//         WHERE Family_id = $${paramIndex}
//     `;

//     try {
//         const result = await pool.query(query, params);
//         if (result.rowCount > 0) {
//             res.json({ success: true });
//         } else {
//             res.status(404).json({ error: 'Family not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function deleteFamily(req, res) {
//     const { Family_id } = req.params;
//     const query = `DELETE FROM family WHERE Family_id = $1`;
//     try {
//         const result = await pool.query(query, [Family_id]);
//         if (result.rowCount > 0) {
//             res.json({ success: true });
//         } else {
//             res.status(404).json({ error: 'Family not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function listFamily(req, res) {
//     const { page = 1, limit = 10, search = '', sortBy = 'Family_id', sortOrder = 'asc' } = req.query;
//     const offset = (page - 1) * limit;
//     let query = `SELECT * FROM family`;
//     const params = [];
//     let paramIndex = 1;

//     if (search) {
//         query += ` WHERE Character ILIKE $${paramIndex} OR CAST(Person_id AS TEXT) ILIKE $${paramIndex + 1}`;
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

// async function getSingleFamily(req, res) {
//     const { Family_id } = req.params;
//     const query = `SELECT * FROM family WHERE Family_id = $1`;
//     try {
//         const { rows } = await pool.query(query, [Family_id]);
//         if (rows[0]) {
//             res.json(rows[0]);
//         } else {
//             res.status(404).json({ error: 'Family not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// module.exports.updateFamily = updateFamily;
// module.exports.deleteFamily = deleteFamily;
// module.exports.listFamily = listFamily;
// module.exports.getSingleFamily = getSingleFamily;
// module.exports.createFamily = createFamily;




const express = require('express');

const router = express.Router();

const {
    createFamily,
    updateFamily,
    deleteFamily,
    listFamily,
    getSingleFamily
} = require('./family.controller');
const {
    schCreateFamily,
    schUpdateFamily,
    schUpdateFamilyParam,
    schListFamily,
    schGetSingleFamily,
    schDeleteFamily
} = require('./input/family.scheme');
const { validateBody, validateParams, validateQuery } = require('../../middleware/validate.middleware');

// Create family
router.post(
    '/',
    validateBody(schCreateFamily),
    createFamily
);

// Update family
router.put(
    '/:Family_id',
    validateParams(schUpdateFamilyParam),
    validateBody(schUpdateFamily),
    updateFamily
);

// Delete family
router.delete(
    '/:Family_id',
    validateParams(schDeleteFamily),
    deleteFamily
);

// List families
router.get(
    '/',
    validateQuery(schListFamily),
    listFamily
);

// Get single family
router.get(
    '/:Family_id',
    validateParams(schGetSingleFamily),
    getSingleFamily
);

module.exports = router;