const Joi = require('joi');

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
const schCreatePerson = Joi.object({
    Person_id: Joi.number().integer().required(),
    Name: Joi.string().max(100).required(),
    Date_of_birth: Joi.date().required(),
    Gender: Joi.boolean().required(),
    Blood_group: Joi.string().max(100).required(),
    Age: Joi.number().integer().required()
});

const schUpdatePersonParam = Joi.object({
    Person_id: Joi.number().integer().required()
});

const schUpdatePerson = Joi.object({
    Name: Joi.string().max(100),
    Date_of_birth: Joi.date(),
    Gender: Joi.boolean(),
    Blood_group: Joi.string().max(100),
    Age: Joi.number().integer()
});

const schListPerson = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).default(10),
    search: Joi.string().allow(''),
    sortBy: Joi.string().valid('Person_id', 'Name', 'Date_of_birth', 'Gender', 'Blood_group', 'Age'),
    sortOrder: Joi.string().valid('asc', 'desc')
});

const schGetSinglePerson = Joi.object({
    Person_id: Joi.number().integer().required()
});

const schDeletePerson = Joi.object({
    Person_id: Joi.number().integer().required()
});

module.exports = {
    schCreatePerson,
    schUpdatePersonParam,
    schUpdatePerson,
    schListPerson,
    schGetSinglePerson,
    schDeletePerson
};
