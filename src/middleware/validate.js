
import Joi from 'joi';

const validate = (schema) => (req, res, next) => {
    const validSchema = Joi.compile(schema);

    // Pick the allowed payload types defined in our schema rules
    const object = ['params', 'query', 'body', 'file'].reduce((obj, key) => {
        if (Object.prototype.hasOwnProperty.call(schema, key)) {
            obj[key] = req[key];
        }
        return obj;
    }, {});

    const { value, error } = validSchema.validate(object, { abortEarly: false });

    if (error) {
        // Format the Joi errors cleanly into an object mapping fields to readable messages
        const errorDetails = {};
        error.details.forEach((detail) => {
            const field = detail.path[detail.path.length - 1]; // Get the actual field name
            errorDetails[field] = detail.message.replace(/\"/g, '');
        });

        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errorDetails
        });
    }

    // Get all the validated values and assign them back to the request object
    Object.keys(value).forEach((key) => {
        if (key === 'query' || key === 'params' || key === 'body') {
            Object.assign(req[key], value[key]);
        } else {
            req[key] = value[key];
        }
    });

    return next();
};

export default validate;
