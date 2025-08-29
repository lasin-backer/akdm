const express = require('express');
const router = express.Router();

const {
    createContact,
    updateContact,
    deleteContact,
    listContact,
    getSingleContact
} = require('./contact.controller'); // Assuming your controller functions are in this file

const {
    schCreateContact,
    schUpdateContact,
    schUpdateContactParam
} = require('./input/contact.scheme'); // Update path as needed

const { validateBody, validateParams } = require('../../middleware/validate.middleware');

// Create contact
router.post(
    '/',
    validateBody(schCreateContact),
    createContact
);

// Update contact
router.put(
    '/:Contacts_id',
    validateParams(schUpdateContactParam),
    validateBody(schUpdateContact),
    updateContact
);

// Delete contact
router.delete(
    '/:Contacts_id',
    validateParams(schUpdateContactParam),
    deleteContact
);

// List contacts
router.get('/', listContact);

// Get single contact
router.get(
    '/single/:Contacts_id',
    validateParams(schUpdateContactParam),
    getSingleContact
);

module.exports = router;
