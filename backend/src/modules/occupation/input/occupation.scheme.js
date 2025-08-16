const Joi = require('joi');

// CREATE TABLE Occupation
// (
//   Occupation_id INT          NOT NULL,
//   Type          varchar(100),
//   Name          varchar(100),
//   Person_id     int          NOT NULL,
//   PRIMARY KEY (Occupation_id)
// );
const schCreateOccupation = Joi.object({
    Type: Joi.string().max(100).required(),
    Name: Joi.string().max(100).required(),
    Person_id: Joi.number().integer().required()
});

const schUpdateOccupationParam = Joi.object({
    Occupation_id: Joi.number().integer().required()
});

const schUpdateOccupation = Joi.object({
    Type: Joi.string().max(100),
    Name: Joi.string().max(100),
    Person_id: Joi.number().integer()
});

const schListOccupation = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).default(10),
    search: Joi.string().allow(''),
    sortBy: Joi.string().valid('Type', 'Name', 'Person_id', 'Occupation_id'),
    sortOrder: Joi.string().valid('asc', 'desc')
});

const schGetSingleOccupation = Joi.object({
    Occupation_id: Joi.number().integer().required()
});

const schDeleteOccupation = Joi.object({
    Occupation_id: Joi.number().integer().required()
});

module.exports = {
    schUpdateOccupationParam,
    schCreateOccupation,
    schUpdateOccupation,
    schListOccupation,
    schGetSingleOccupation,
    schDeleteOccupation
};
