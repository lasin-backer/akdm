const express = require('express');

const router = express.Router();

const {
    createAddress,
    updateAddress,
    deleteAddress,
    listAddress,
    getSingleAddress
} = require('./address.controller');
const { schCreateAddress, schUpdateAddress, schUpdateAddressParam } = require('./input/address.scheme');
const { validateBody, validateParams } = require('../../middleware/validate.middleware');

// Create address
router.post(
    '/',
    validateBody(schCreateAddress),
    createAddress
);

// Update address
router.put(
    '/:Adress_id',
    validateParams(schUpdateAddressParam),
    validateBody(schUpdateAddress),
    updateAddress);

// // Delete address
router.delete('/:Adress_id',
    validateParams(schUpdateAddressParam),
    deleteAddress);

// // List addresses
router.get('/', listAddress);

// Get single address
router.get('/:Adress_id',
    validateParams(schUpdateAddressParam),
    getSingleAddress);

module.exports = router;
