const { z } = require("zod");

const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Name is required")
        .max(100, "Name must not exceed 100 characters"),

    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Invalid email address")
        .max(100, "Email must not exceed 100 characters"),

    password: z
        .string()
        .min(8, "Password must contain at least 8 characters")
        .max(72, "Password must not exceed 72 characters")
});

module.exports = {
    registerSchema
};
