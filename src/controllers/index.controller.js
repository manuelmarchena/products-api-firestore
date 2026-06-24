export const getApiInfo = (req, res) => {
    res.json({
        message: 'Products API is running',
        version: '1.0.0'
    });
};

export const getHealthStatus = (req, res) => {
    res.json({
        status: 'ok',
        service: 'products-api-node-firestore'
    });
};