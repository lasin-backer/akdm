const Joi = require('joi');

/**
 * Middleware to validate request body using a Joi schema.
 * @param {Joi.ObjectSchema} schema - Joi validation schema.
 */
const validateBody = (schema) => {
    return async (req, res, next) => {
        try {
            const validated = await schema.validateAsync(req.body, { abortEarly: false });
            req.body = validated;
            next();
        } catch (error) {
            res.status(422).send({
                message: error?.message
            })
        }
    };
}

/**
 * Middleware to validate request params using a Joi schema.
 * @param {Joi.ObjectSchema} schema - Joi validation schema.
 */
function validateParams(schema) {
    return async (req, res, next) => {
        try {
            const validated = await schema.validateAsync(req.params, { abortEarly: false });
            req.params = validated;
            next();
        } catch (error) {
            res.status(422).send({
                message: error?.message
            })
        }
    };
}

/**
 * Middleware to validate request query using a Joi schema.
 * @param {Joi.ObjectSchema} schema - Joi validation schema.
 */
function validateQuery(schema) {
    return (req, res, next) => {
        const { error } = schema.validate(req.query, { abortEarly: false });
        if (error) {
            return res.status(400).json({
                message: 'Validation error',
                details: error.details.map(detail => detail.message)
            });
        }
        next();
    };
}

module.exports = { validateBody, validateQuery, validateParams };