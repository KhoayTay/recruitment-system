const { z } = require("zod");

const requiredText = (field, maxLength) =>
    z.string()
        .trim()
        .min(1, `${field} is required`)
        .max(
            maxLength,
            `${field} must not exceed ${maxLength} characters`
        );

const createJobSchema = z.object({
    title: requiredText("Title", 255),
    company: requiredText("Company", 255),
    description: z.string()
        .trim()
        .min(1, "Description is required"),
    location: requiredText("Location", 255),
    salary: requiredText("Salary", 100)
});

module.exports = {
    createJobSchema
};