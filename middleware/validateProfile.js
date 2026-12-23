
const validateProfile = (req, res, next) => {
    const { name, email, professionalTitle, biography } = req.body || {};

    // Check required fields
    if (!name || !email || !professionalTitle || !biography) {
        return res.status(400).json({
            error: 'All fields are required',
            requiredFields: [
                'name',
                'email',
                'professionalTitle',
                'biography'
            ]
        });
    }

    // Check that all fields are strings
    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof professionalTitle !== 'string' ||
        typeof biography !== 'string'
    ) {
        return res.status(400).json({
            error: 'All fields must be strings'
        });
    }

    // Check that fields are not empty
    if (
        !name.trim() ||
        !email.trim() ||
        !professionalTitle.trim() ||
        !biography.trim()
    ) {
        return res.status(400).json({
            error: 'Fields cannot be empty'
        });
    }

    // Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({
            error: 'Invalid email format'
        });
    }

    next();
};

module.exports = validateProfile;
