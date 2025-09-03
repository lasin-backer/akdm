// CREATE TABLE family
// (
//   Family_id INT  NOT NULL,
//   Character CHAR NOT NULL,
//   Person_id int  NOT NULL,
//   PRIMARY KEY (Family_id)
// );









const Joi = require('joi');

const schCreateFamily = Joi.object({
    Character: Joi.string().required(),
    Person_id: Joi.number().integer().required()
});

const schUpdateFamilyParam = Joi.object({
    Family_id: Joi.number().integer().required()
});

const schUpdateFamily = Joi.object({
    Character: Joi.string(),
    Person_id: Joi.number().integer()
});

const schListFamily = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).default(10),
    search: Joi.string().allow(''),
    sortBy: Joi.string().valid('Character', 'Person_id'),
    sortOrder: Joi.string().valid('asc', 'desc')
});

const schGetSingleFamily = Joi.object({
    Family_id: Joi.number().integer().required()
});

const schDeleteFamily = Joi.object({
    Family_id: Joi.number().integer().required()
});

module.exports = {
    schUpdateFamilyParam,
    schCreateFamily,
    schUpdateFamily,
    schListFamily,
    schGetSingleFamily,
    schDeleteFamily
};
