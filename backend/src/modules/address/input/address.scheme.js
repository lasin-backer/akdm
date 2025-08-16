const Joi = require('joi');

// CREATE TABLE adress
// (
//   Adress_id  INT  NOT NULL,
//   Country    CHAR NOT NULL,
//   State      CHAR NOT NULL,
//   District   CHAR NOT NULL,
//   Place      CHAR NOT NULL,
//   House_name CHAR NOT NULL,
//   House_no   CHAR NOT NULL,
//   Member     INT  NOT NULL,
//   Pin_code   INT  NOT NULL,
//   Person_id  int  NOT NULL,
//   PRIMARY KEY (Adress_id)
// );

const schCreateAddress = Joi.object({
    Country: Joi.string().required(),
    State: Joi.string().required(),
    District: Joi.string().required(),
    Place: Joi.string().required(),
    House_name: Joi.string().required(),
    House_no: Joi.string().required(),
    Member: Joi.number().integer().required(),
    Pin_code: Joi.number().integer().required(),
    Person_id: Joi.number().integer().required()
});

const schUpdateAddressParam = Joi.object({
    Adress_id: Joi.number().integer().required()
});

const schUpdateAddress = Joi.object({
    Country: Joi.string(),
    State: Joi.string(),
    District: Joi.string(),
    Place: Joi.string(),
    House_name: Joi.string(),
    House_no: Joi.string(),
    Member: Joi.number().integer(),
    Pin_code: Joi.number().integer(),
    Person_id: Joi.number().integer()
});

const schListAddress = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).default(10),
    search: Joi.string().allow(''),
    sortBy: Joi.string().valid('Country', 'State', 'District', 'Place', 'House_name', 'House_no', 'Member', 'Pin_code', 'Person_id'),
    sortOrder: Joi.string().valid('asc', 'desc')
});

const schGetSingleAddress = Joi.object({
    Adress_id: Joi.number().integer().required()
});

const schDeleteAddress = Joi.object({
    Adress_id: Joi.number().integer().required()
});

module.exports = {
    schUpdateAddressParam,
    schCreateAddress,
    schUpdateAddress,
    schListAddress,
    schGetSingleAddress,
    schDeleteAddress
};