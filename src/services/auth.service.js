import jwt from 'jsonwebtoken';

const DEFAULT_EMAIL = 'admin@test.com';
const DEFAULT_PASSWORD = '123456';
const DEFAULT_JWT_SECRET = 'dev_secret_change_me';

export const loginService = async (credentials) => {
    const { email, password } = credentials;

    if (!email || !password) {
        return {
            error: 'Email and password are required',
        };
    }

    const validEmail = process.env.AUTH_USER_EMAIL || DEFAULT_EMAIL;
    const validPassword = process.env.AUTH_USER_PASSWORD || DEFAULT_PASSWORD;

    if (email !== validEmail || password !== validPassword) {
        return {
            error: 'Invalid credentials',
        };
    }

    const token = jwt.sign(
        {
            email,
            role: 'admin',
        },
        process.env.JWT_SECRET || DEFAULT_JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '1h',
        }
    );

    return {
        data: {
            token,
        },
    };
};