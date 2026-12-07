import Joi from "joi";

// validates the :id route parameter, e.g. PUT /employees/:id
export const idParamSchema = Joi.object({
    id: Joi.number().integer().positive().required(),
});
