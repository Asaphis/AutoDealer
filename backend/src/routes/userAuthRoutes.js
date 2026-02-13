const express = require('express');
const router = express.Router();
const authController = require('../controllers/userAuthController');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected routes
router.get('/profile', protect, authController.getProfile);
router.put('/profile', protect, authController.updateProfile);
router.put('/password', protect, authController.changePassword);

// Favorites
router.post('/favorites', protect, authController.addToFavorites);
router.delete('/favorites/:vehicleId', protect, authController.removeFromFavorites);
router.get('/favorites', protect, authController.getFavorites);

module.exports = router;
