const express = require('express');
const router = express.Router();
const inquiryController = require('../controllers/inquiryController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// Public route - submit inquiry
router.post('/', inquiryController.submitInquiry);

// Protected routes (admin only)
router.get('/', 
  authMiddleware, 
  roleMiddleware('super_admin', 'admin', 'manager'), 
  inquiryController.getInquiries
);

router.get('/stats', 
  authMiddleware, 
  roleMiddleware('super_admin', 'admin', 'manager'), 
  inquiryController.getInquiryStats
);

router.get('/:id', 
  authMiddleware, 
  roleMiddleware('super_admin', 'admin', 'manager'), 
  inquiryController.getInquiry
);

router.put('/:id', 
  authMiddleware, 
  roleMiddleware('super_admin', 'admin', 'manager'), 
  inquiryController.updateInquiry
);

router.delete('/:id', 
  authMiddleware, 
  roleMiddleware('super_admin', 'admin'), 
  inquiryController.deleteInquiry
);

module.exports = router;
