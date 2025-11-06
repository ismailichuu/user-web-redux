import jwt from 'jsonwebtoken';

export const generateToken = (userId, role = 'user') => {
    const refreshToken = jwt.sign(
        { id: userId, role},
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: process.env.REFRESH_TOKEN_EXPIRES || '1d' }
    );

    const accessToken = jwt.sign(
        { id: userId, role },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRES || '15m' }
    );

    return {refreshToken, accessToken};
};

