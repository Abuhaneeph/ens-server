const Joi = require('joi');

const registerSchema = Joi.object({
  ens_name: Joi.string()
    .pattern(/^[a-z0-9]+(\.[a-z0-9]+)*\.eth$/)
    .required()
    .messages({
      'string.pattern.base': 'ENS name must be in format like alice.eth',
      'any.required': 'ENS name is required'
    }),
  eth_address: Joi.string()
    .pattern(/^0x[a-fA-F0-9]{40}$/)
    .required()
    .messages({
      'string.pattern.base': 'Ethereum address must be 42 characters starting with 0x',
      'any.required': 'Ethereum address is required'
    })
});

const validateRegister = (req, res, next) => {
  const { error } = registerSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      error: error.details[0].message
    });
  }
  next();
};

module.exports = {
  validateRegister
};