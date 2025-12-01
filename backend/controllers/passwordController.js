const { checkStrength } = require('../utils/passwordChecker');

const analytics = { Weak: 0, Medium: 0, Strong: 0 };

const analyzePassword = (req, res) => {
    const { password } = req.body;

    if (!password) {
        return res.status(400).json({ error: "Password is required" });
    }

    const result = checkStrength(password);

    // Track analytics
    if (analytics[result.strength] !== undefined) {
        analytics[result.strength]++;
    }

    res.json(result);
};

const getAnalytics = (req, res) => {
    res.json(analytics);
};

module.exports = { analyzePassword, getAnalytics };

