const Profile = require('../models/profileModel');

// GET /api/profiles
const getAllProfiles = (req, res, next) => {
    try {
        const profiles = Profile.getAllProfiles();

        res.status(200).json(profiles);
    } catch (error) {
        next(error);
    }
};

// GET /api/profiles/:id
const getProfileById = (req, res, next) => {
    try {
        const profile = Profile.getProfileById(req.params.id);

        if (!profile) {
            return res.status(404).json({
                message: 'Profile not found'
            });
        }

        res.status(200).json(profile);
    } catch (error) {
        next(error);
    }
};

// POST /api/profiles
const createProfile = (req, res, next) => {
    try {
        const newProfile = Profile.createProfile(req.body);

        res.status(201).json({
            message: 'Profile created successfully',
            profile: newProfile
        });
    } catch (error) {
        next(error);
    }
};

// PUT /api/profiles/:id
const updateProfile = (req, res, next) => {
    try {
        const updatedProfile = Profile.updateProfile(
            req.params.id,
            req.body
        );

        if (!updatedProfile) {
            return res.status(404).json({
                message: 'Profile not found'
            });
        }

        res.status(200).json({
            message: 'Profile updated successfully',
            profile: updatedProfile
        });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/profiles/:id
const deleteProfile = (req, res, next) => {
    try {
        const deletedProfile = Profile.deleteProfile(req.params.id);

        if (!deletedProfile) {
            return res.status(404).json({
                message: 'Profile not found'
            });
        }

        res.status(200).json({
            message: 'Profile deleted successfully',
            profile: deletedProfile
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
