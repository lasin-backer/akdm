// CREATE TABLE vehicles (
//      Vehicle_id INT NOT NULL,
//      Type CHAR, Name CHAR, 
//      Person_id int NOT NULL, 
//      PRIMARY KEY (Vehicle_id) 
//     );





const Joi = require('joi');



const schCreateVehicle = Joi.object({
    Type: Joi.string().required(),
    Name: Joi.string().required(),
    Person_id: Joi.number().integer().required()
});

const schUpdateVehicleParam = Joi.object({
    Vehicle_id: Joi.number().integer().required()
});

const schUpdateVehicle = Joi.object({
    Type: Joi.string(),
    Name: Joi.string(),
    Person_id: Joi.number().integer()
});

const schListVehicle = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).default(10),
    search: Joi.string().allow(''),
    sortBy: Joi.string().valid('Type', 'Name', 'Person_id'),
    sortOrder: Joi.string().valid('asc', 'desc')
});

const schGetSingleVehicle = Joi.object({
    Vehicle_id: Joi.number().integer().required()
});

const schDeleteVehicle = Joi.object({
    Vehicle_id: Joi.number().integer().required()
});

module.exports = {
    schUpdateVehicleParam,
    schCreateVehicle,
    schUpdateVehicle,
    schListVehicle,
    schGetSingleVehicle,
    schDeleteVehicle
};
