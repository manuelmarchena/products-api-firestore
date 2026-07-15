import { loginService } from '../services/auth.service.js';

export const login = async (req, res) => {
    const result = await loginService(req.body);

    if (result.error) {
        return res.status(401).json({
            message: result.error,
        });
    }

    return res.status(200).json(result.data);
};