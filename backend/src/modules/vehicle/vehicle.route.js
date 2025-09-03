// // // CREATE TABLE vehicles (
// // //      Vehicle_id INT NOT NULL,
// // //      Type CHAR, Name CHAR, 
// // //      Person_id int NOT NULL, 
// // //      PRIMARY KEY (Vehicle_id) 
// // //     );





// // const Joi = require('joi');



// // const schCreateVehicle = Joi.object({
// //     Type: Joi.string().required(),
// //     Name: Joi.string().required(),
// //     Person_id: Joi.number().integer().required()
// // });

// // const schUpdateVehicleParam = Joi.object({
// //     Vehicle_id: Joi.number().integer().required()
// // });

// // const schUpdateVehicle = Joi.object({
// //     Type: Joi.string(),
// //     Name: Joi.string(),
// //     Person_id: Joi.number().integer()
// // });

// // const schListVehicle = Joi.object({
// //     page: Joi.number().integer().min(1).default(1),
// //     limit: Joi.number().integer().min(1).default(10),
// //     search: Joi.string().allow(''),
// //     sortBy: Joi.string().valid('Type', 'Name', 'Person_id'),
// //     sortOrder: Joi.string().valid('asc', 'desc')
// // });

// // const schGetSingleVehicle = Joi.object({
// //     Vehicle_id: Joi.number().integer().required()
// // });

// // const schDeleteVehicle = Joi.object({
// //     Vehicle_id: Joi.number().integer().required()
// // });

// // module.exports = {
// //     schUpdateVehicleParam,
// //     schCreateVehicle,
// //     schUpdateVehicle,
// //     schListVehicle,
// //     schGetSingleVehicle,
// //     schDeleteVehicle
// // };







// const { pool } = require('../../service/db.service');

// async function createVehicle(req, res) {
//     const {
//         Type,
//         Name,
//         Person_id
//     } = req.body;

//     const query = `
//         INSERT INTO vehicles
//         (Type, Name, Person_id)
//         VALUES ($1, $2, $3)
//         RETURNING Vehicle_id
//     `;

//     const params = [Type, Name, Person_id];

//     try {
//         const { rows } = await pool.query(query, params);
//         res.status(201).json({ Vehicle_id: rows[0].vehicle_id });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function updateVehicle(req, res) {
//     const { Vehicle_id } = req.params;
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

//     params.push(Vehicle_id);

//     const query = `
//         UPDATE vehicles
//         SET ${fields.join(', ')}
//         WHERE Vehicle_id = $${paramIndex}
//     `;

//     try {
//         const result = await pool.query(query, params);
//         if (result.rowCount > 0) {
//             res.json({ success: true });
//         } else {
//             res.status(404).json({ error: 'Vehicle not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function deleteVehicle(req, res) {
//     const { Vehicle_id } = req.params;
//     const query = `DELETE FROM vehicles WHERE Vehicle_id = $1`;
//     try {
//         const result = await pool.query(query, [Vehicle_id]);
//         if (result.rowCount > 0) {
//             res.json({ success: true });
//         } else {
//             res.status(404).json({ error: 'Vehicle not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// async function listVehicle(req, res) {
//     const { page = 1, limit = 10, search = '', sortBy = 'Vehicle_id', sortOrder = 'asc' } = req.query;
//     const offset = (page - 1) * limit;
//     let query = `SELECT * FROM vehicles`;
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

// async function getSingleVehicle(req, res) {
//     const { Vehicle_id } = req.params;
//     const query = `SELECT * FROM vehicles WHERE Vehicle_id = $1`;
//     try {
//         const { rows } = await pool.query(query, [Vehicle_id]);
//         if (rows[0]) {
//             res.json(rows[0]);
//         } else {
//             res.status(404).json({ error: 'Vehicle not found' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

// module.exports.createVehicle = createVehicle;
// module.exports.updateVehicle = updateVehicle;
// module.exports.deleteVehicle = deleteVehicle;
// module.exports.listVehicle = listVehicle;
// module.exports.getSingleVehicle = getSingleVehicle;



const express = require('express');

const router = express.Router();

const {
    createVehicle,
    updateVehicle,
    deleteVehicle,
    listVehicle,
    getSingleVehicle
} = require('./vehicle.controller'); // or './vehicle.controller' if you split controllers

const {
    schCreateVehicle,
    schUpdateVehicle,
    schUpdateVehicleParam,
    schListVehicle,
    schGetSingleVehicle,
    schDeleteVehicle
} = require('./input/vehicle.scheme');

const { validateBody, validateParams, validateQuery } = require('../../middleware/validate.middleware');

// Create vehicle
router.post(
    '/',
    validateBody(schCreateVehicle),
    createVehicle
);

// Update vehicle
router.put(
    '/:Vehicle_id',
    validateParams(schUpdateVehicleParam),
    validateBody(schUpdateVehicle),
    updateVehicle
);

// Delete vehicle
router.delete(
    '/:Vehicle_id',
    validateParams(schDeleteVehicle),
    deleteVehicle
);

// List vehicles
router.get(
    '/',
    validateQuery(schListVehicle),
    listVehicle
);

// Get single vehicle
router.get(
    '/:Vehicle_id',
    validateParams(schGetSingleVehicle),
    getSingleVehicle
);

module.exports = router;