const express = require('express');
const router = express.Router();
const brandingController = require('../controllers/brandingController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// Public route
router.get('/', brandingController.getBranding);

// Protected routes (admin only)
router.put('/', 
  authMiddleware, 
  roleMiddleware('super_admin', 'admin'), 
  brandingController.updateBranding
);

module.exports = router;
