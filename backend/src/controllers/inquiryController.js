const { Op } = require('sequelize');
const { Inquiry, Vehicle } = require('../models');

// Submit new inquiry (public)
exports.submitInquiry = async (req, res) => {
  try {
    const {
      vehicleId,
      name,
      email,
      phone,
      message,
      inquiryType = 'general'
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required.'
      });
    }

    const inquiry = await Inquiry.create({
      vehicleId: vehicleId || null,
      name,
      email,
      phone,
      message,
      inquiryType,
      status: 'new',
      source: 'website'
    });

    // Increment inquiry count for vehicle if vehicleId provided
    if (vehicleId) {
      await Vehicle.increment('inquiryCount', { where: { id: vehicleId } });
    }

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully. We will contact you soon.',
      data: { inquiry }
    });
  } catch (error) {
    console.error('Submit inquiry error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while submitting inquiry.'
    });
  }
};

// Get all inquiries (admin)
exports.getInquiries = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      status,
      inquiryType,
      search,
      sortBy = 'createdAt',
      sortOrder = 'DESC'
    } = req.query;

    const where = {};
    const order = [[sortBy, sortOrder.toUpperCase()]];
    const offset = (page - 1) * limit;

    if (status) where.status = status;
    if (inquiryType) where.inquiryType = inquiryType;
    
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
        { phone: { [Op.iLike]: `%${search}%` } },
        { message: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows: inquiries } = await Inquiry.findAndCountAll({
      where,
      order,
      limit: parseInt(limit),
      offset,
      include: [
        { model: Vehicle, as: 'vehicle', attributes: ['id', 'make', 'model', 'year', 'vin'] }
      ]
    });

    res.json({
      success: true,
      data: {
        inquiries,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get inquiries error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching inquiries.'
    });
  }
};

// Get single inquiry
exports.getInquiry = async (req, res) => {
  try {
    const { id } = req.params;

    const inquiry = await Inquiry.findByPk(id, {
      include: [
        { model: Vehicle, as: 'vehicle' }
      ]
    });

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found.'
      });
    }

    res.json({
      success: true,
      data: { inquiry }
    });
  } catch (error) {
    console.error('Get inquiry error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching inquiry.'
    });
  }
};

// Update inquiry status
exports.updateInquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const inquiry = await Inquiry.findByPk(id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found.'
      });
    }

    await inquiry.update({
      status: status || inquiry.status,
      notes: notes || inquiry.notes
    });

    res.json({
      success: true,
      message: 'Inquiry updated successfully.',
      data: { inquiry }
    });
  } catch (error) {
    console.error('Update inquiry error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while updating inquiry.'
    });
  }
};

// Delete inquiry
exports.deleteInquiry = async (req, res) => {
  try {
    const { id } = req.params;

    const inquiry = await Inquiry.findByPk(id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found.'
      });
    }

    await inquiry.destroy();

    res.json({
      success: true,
      message: 'Inquiry deleted successfully.'
    });
  } catch (error) {
    console.error('Delete inquiry error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while deleting inquiry.'
    });
  }
};

// Get inquiry statistics
exports.getInquiryStats = async (req, res) => {
  try {
    const byStatus = await Inquiry.findAll({
      attributes: [
        'status',
        [require('sequelize').fn('COUNT', '*'), 'count']
      ],
      group: ['status'],
      raw: true
    });

    const byType = await Inquiry.findAll({
      attributes: [
        'inquiryType',
        [require('sequelize').fn('COUNT', '*'), 'count']
      ],
      group: ['inquiryType'],
      raw: true
    });

    const totalCount = await Inquiry.count();
    const newCount = await Inquiry.count({ where: { status: 'new' } });

    res.json({
      success: true,
      data: {
        byStatus,
        byType,
        total: totalCount,
        new: newCount
      }
    });
  } catch (error) {
    console.error('Get inquiry stats error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching statistics.'
    });
  }
};
