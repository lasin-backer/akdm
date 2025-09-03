const Joi = require('joi');

const schCreateDegree = Joi.object({
    
    Type: Joi.string().max(100).required(),
    Name: Joi.string().max(100).required(),
    Person_id: Joi.number().integer().required()
});

const schUpdateDegreeParam = Joi.object({
    Degree_id: Joi.number().integer().required()
});

const schUpdateDegree = Joi.object({
    Type: Joi.string().max(100),
    Name: Joi.string().max(100),
    Person_id: Joi.number().integer()
});

const schListDegree = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).default(10),
    search: Joi.string().allow(''),
    sortBy: Joi.string().valid('Degree_id', 'Type', 'Name', 'Person_id'),
    sortOrder: Joi.string().valid('asc', 'desc')
});

const schGetSingleDegree = Joi.object({
    Degree_id: Joi.number().integer().required()
});

const schDeleteDegree = Joi.object({
    Degree_id: Joi.number().integer().required()
});

module.exports = {
    schCreateDegree,
    schUpdateDegreeParam,
    schUpdateDegree,
    schListDegree,
    schGetSingleDegree,
    schDeleteDegree
};
