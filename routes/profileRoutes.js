
const express = require('express');

const router = express.Router();

const profileController = require('../controllers/profileController');
const validateProfile = require('../middleware/validateProfile');

// GET /api/profiles
router.get('/', profileController.getAllProfiles);

// GET /api/profiles/:id
router.get('/:id', profileController.getProfileById);

// POST /api/profiles
router.post('/', validateProfile, profileController.createProfile);

// PUT /api/profiles/:id
router.put('/:id', validateProfile, profileController.updateProfile);

// DELETE /api/profiles/:id
router.delete('/:id', profileController.deleteProfile);

module.exports = router;
