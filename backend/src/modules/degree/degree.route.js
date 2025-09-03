
const express = require('express');

const router = express.Router();



// async function createDegree(req, res) {
//     const {
//         Type,
//         Name,
//         Person_id
//     } = req.body;

//     const query = `
//     INSERT INTO degree
//     (Type, Name, Person_id)
//     VALUES ($1, $2, $3)
//     RETURNING Degree_id
//     `;

//     const params = [
//         Type,
//         Name,
//         Person_id
//     ];

//     try {
//         const { rows } = await pool.query(query, params);
//         res.status(201).json({ Degree_id: rows[0].degree_id });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function updateDegree(req, res) {
//     const { Degree_id } = req.params;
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

//     params.push(Degree_id);

//     const query = `
//       UPDATE degree
//       SET ${fields.join(', ')}
//       WHERE Degree_id = $${paramIndex}
//     `;

//     try {
//         const result = await pool.query(query, params);
//         if (result.rowCount > 0) {
//             res.json({ success: true });
//         } else {
//             res.status(404).json({ error: 'Degree not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function deleteDegree(req, res) {
//     const { Degree_id } = req.params;
//     const query = `DELETE FROM degree WHERE Degree_id = $1`;
//     try {
//         const result = await pool.query(query, [Degree_id]);
//         if (result.rowCount > 0) {
//             res.json({ success: true });
//         } else {
//             res.status(404).json({ error: 'Degree not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function listDegree(req, res) {
//     const { page = 1, limit = 10, search = '', sortBy = 'Degree_id', sortOrder = 'asc' } = req.query;
//     const offset = (page - 1) * limit;
//     let query = `SELECT * FROM degree`;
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

// async function getSingleDegree(req, res) {
//     const { Degree_id } = req.params;
//     const query = `SELECT * FROM degree WHERE Degree_id = $1`;
//     try {
//         const { rows } = await pool.query(query, [Degree_id]);
//         if (rows[0]) {
//             res.json(rows[0]);
//         } else {
//             res.status(404).json({ error: 'Degree not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }
// module.exports = {
//     createDegree,
//     updateDegree,   
//     deleteDegree,
//     listDegree,
//     getSingleDegree
// };

const {
    createDegree,
    updateDegree,
    deleteDegree,
    listDegree,
    getSingleDegree
} = require('./degree.controller');
const { schCreateDegree, schUpdateDegree, schUpdateDegreeParam } = require('./input/degree.scheme');
const { validateBody, validateParams } = require('../../middleware/validate.middleware');

// Create degree
router.post(
    '/',
    validateBody(schCreateDegree),
    createDegree
);

// Update degree
router.put(
    '/:Degree_id',
    validateParams(schUpdateDegreeParam),
    validateBody(schUpdateDegree),
    updateDegree
);

// Delete degree
router.delete(
    '/:Degree_id',
    validateParams(schUpdateDegreeParam),
    deleteDegree
);

// List degrees
router.get('/', listDegree);

// Get single degree
router.get(
    '/:Degree_id',
    validateParams(schUpdateDegreeParam),
    getSingleDegree
);

module.exports = router;







