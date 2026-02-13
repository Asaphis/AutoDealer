const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// Public routes
router.get('/', vehicleController.getVehicles);
router.get('/featured', vehicleController.getFeaturedVehicles);
router.get('/stats', vehicleController.getVehicleStats);
router.get('/:id', vehicleController.getVehicle);

// Protected routes (admin only)
router.post('/', 
  authMiddleware, 
  roleMiddleware('super_admin', 'admin', 'manager'), 
  vehicleController.createVehicle
);

router.put('/:id', 
  authMiddleware, 
  roleMiddleware('super_admin', 'admin', 'manager'), 
  vehicleController.updateVehicle
);

router.delete('/:id', 
  authMiddleware, 
  roleMiddleware('super_admin', 'admin'), 
  vehicleController.deleteVehicle
);

module.exports = router;
