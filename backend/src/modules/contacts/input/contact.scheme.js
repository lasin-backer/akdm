const Joi = require('joi');


// CREATE TABLE contacts
// (
//   Contacts_id int  NOT NULL,
//   Type        CHAR,
//   contacts    CHAR,
//   Person_id   int  NOT NULL,
//   PRIMARY KEY (Contacts_id)
// );



const schCreateContact = Joi.object({
    Type: Joi.string().required(),
    contacts: Joi.string().required(),
    Person_id: Joi.number().integer().required()
});

const schUpdateContactParam = Joi.object({
    Contacts_id: Joi.number().integer().required()
});

const schUpdateContact = Joi.object({
    Type: Joi.string(),
    contacts: Joi.string(),
    Person_id: Joi.number().integer()
});

const schListContact = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).default(10),
    search: Joi.string().allow(''),
    sortBy: Joi.string().valid('Type', 'contacts', 'Person_id'),
    sortOrder: Joi.string().valid('asc', 'desc')
});

const schGetSingleContact = Joi.object({
    Contacts_id: Joi.number().integer().required()
});

const schDeleteContact = Joi.object({
    Contacts_id: Joi.number().integer().required()
});

module.exports = {
    schUpdateContactParam,
    schCreateContact,
    schUpdateContact,
    schListContact,
    schGetSingleContact,
    schDeleteContact
};
