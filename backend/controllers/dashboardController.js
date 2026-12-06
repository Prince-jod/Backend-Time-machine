const Investigation = require('../models/Investigation');

const getDashboardStats = async (req, res) => {
    try {
        // Get logged-in user's investigations
        const investigations = await Investigation.find({
            user: req.user._id
        });

        // Total investigations
        const totalInvestigations = investigations.length;

        // Count total errors
        const totalErrors = investigations.reduce((total, item) => {
            return total + (item.levelCounts.get('ERROR') || 0);
        }, 0);

        // Count severity levels
        const severityCounts = {
            LOW: 0,
            MEDIUM: 0,
            HIGH: 0,
            CRITICAL: 0
        };

        investigations.forEach((item) => {
            const severity = item.summary.severity;

            if (severityCounts[severity] !== undefined) {
                severityCounts[severity]++;
            }
        });

        return res.status(200).json({
            success: true,
            data: {
                totalInvestigations,
                totalErrors,
                severityCounts
            }
        });

    } catch (error) {
        console.error('Dashboard stats error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch dashboard statistics'
        });
    }
};

module.exports = { getDashboardStats };