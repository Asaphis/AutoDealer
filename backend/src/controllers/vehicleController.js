const { Op, fn, col, literal } = require('sequelize');
const { Vehicle, Inquiry } = require('../models');

// Helper function to generate slug
const generateSlug = (make, model, year, id) => {
  return `${make.toLowerCase()}-${model.toLowerCase()}-${year}-${id.toString().slice(0, 8)}`;
};

// Get all vehicles with filters
exports.getVehicles = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      make,
      model,
      yearMin,
      yearMax,
      priceMin,
      priceMax,
      mileageMin,
      mileageMax,
      vehicleType,
      fuelType,
      transmission,
      location,
      status = 'available',
      sortBy = 'createdAt',
      sortOrder = 'DESC',
      search
    } = req.query;

    const where = { isActive: true };
    const order = [[sortBy, sortOrder.toUpperCase()]];
    const offset = (page - 1) * limit;

    // Apply filters
    if (make) where.make = { [Op.iLike]: `%${make}%` };
    if (model) where.model = { [Op.iLike]: `%${model}%` };
    if (yearMin || yearMax) {
      where.year = {};
      if (yearMin) where.year[Op.gte] = parseInt(yearMin);
      if (yearMax) where.year[Op.lte] = parseInt(yearMax);
    }
    if (priceMin || priceMax) {
      where.price = {};
      if (priceMin) where.price[Op.gte] = parseFloat(priceMin);
      if (priceMax) where.price[Op.lte] = parseFloat(priceMax);
    }
    if (mileageMin || mileageMax) {
      where.mileage = {};
      if (mileageMin) where.mileage[Op.gte] = parseInt(mileageMin);
      if (mileageMax) where.mileage[Op.lte] = parseInt(mileageMax);
    }
    if (vehicleType) where.vehicleType = vehicleType;
    if (fuelType) where.fuelType = fuelType;
    if (transmission) where.transmission = transmission;
    if (location) where.location = { [Op.iLike]: `%${location}%` };
    if (status) where.status = status;
    
    // Search across multiple fields
    if (search) {
      where[Op.or] = [
        { make: { [Op.iLike]: `%${search}%` } },
        { model: { [Op.iLike]: `%${search}%` } },
        { vin: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows: vehicles } = await Vehicle.findAndCountAll({
      where,
      order,
      limit: parseInt(limit),
      offset,
      attributes: { exclude: ['description'] } // Exclude long description for list
    });

    res.json({
      success: true,
      data: {
        vehicles,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get vehicles error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching vehicles.'
    });
  }
};

// Get single vehicle by ID or slug
exports.getVehicle = async (req, res) => {
  try {
    const { id } = req.params;

    const where = isNaN(id) ? { slug: id } : { id };

    const vehicle = await Vehicle.findOne({
      where,
      include: [
        { model: Inquiry, as: 'inquiries', attributes: ['id'] }
      ]
    });

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found.'
      });
    }

    // Increment view count
    await vehicle.increment('viewCount');

    res.json({
      success: true,
      data: { vehicle }
    });
  } catch (error) {
    console.error('Get vehicle error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching vehicle.'
    });
  }
};

// Create new vehicle
exports.createVehicle = async (req, res) => {
  try {
    const {
      vin,
      make,
      model,
      year,
      mileage,
      engine,
      fuelType,
      transmission,
      color,
      price,
      currency,
      vehicleType,
      status,
      location,
      city,
      country,
      description,
      features,
      photos,
      featured
    } = req.body;

    // Check if VIN exists
    const existingVehicle = await Vehicle.findOne({ where: { vin } });
    if (existingVehicle) {
      return res.status(400).json({
        success: false,
        message: 'Vehicle with this VIN already exists.'
      });
    }

    const vehicle = await Vehicle.create({
      vin,
      make,
      model,
      year,
      mileage,
      engine,
      fuelType,
      transmission,
      color,
      price,
      currency: currency || 'USD',
      vehicleType,
      status: status || 'available',
      location,
      city,
      country,
      description,
      features: features || [],
      photos: photos || [],
      featured: featured || false,
      publishedAt: status === 'available' ? new Date() : null,
      slug: generateSlug(make, model, year, Date.now())
    });

    res.status(201).json({
      success: true,
      message: 'Vehicle created successfully.',
      data: { vehicle }
    });
  } catch (error) {
    console.error('Create vehicle error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while creating vehicle.'
    });
  }
};

// Update vehicle
exports.updateVehicle = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const vehicle = await Vehicle.findByPk(id);

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found.'
      });
    }

    // Update slug if make, model, or year changed
    if (updates.make || updates.model || updates.year) {
      updates.slug = generateSlug(
        updates.make || vehicle.make,
        updates.model || vehicle.model,
        updates.year || vehicle.year,
        vehicle.id
      );
    }

    // Set publishedAt if status changed to available
    if (updates.status === 'available' && vehicle.status !== 'available') {
      updates.publishedAt = new Date();
    }

    await vehicle.update(updates);

    res.json({
      success: true,
      message: 'Vehicle updated successfully.',
      data: { vehicle }
    });
  } catch (error) {
    console.error('Update vehicle error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while updating vehicle.'
    });
  }
};

// Delete vehicle
exports.deleteVehicle = async (req, res) => {
  try {
    const { id } = req.params;

    const vehicle = await Vehicle.findByPk(id);

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found.'
      });
    }

    await vehicle.destroy();

    res.json({
      success: true,
      message: 'Vehicle deleted successfully.'
    });
  } catch (error) {
    console.error('Delete vehicle error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while deleting vehicle.'
    });
  }
};

// Get vehicle statistics
exports.getVehicleStats = async (req, res) => {
  try {
    const stats = await Vehicle.findAll({
      attributes: [
        'status',
        [fn('COUNT', '*'), 'count']
      ],
      group: ['status'],
      raw: true
    });

    const typeStats = await Vehicle.findAll({
      attributes: [
        'vehicleType',
        [fn('COUNT', '*'), 'count']
      ],
      group: ['vehicleType'],
      raw: true
    });

    const totalViews = await Vehicle.sum('viewCount');
    const totalInquiries = await Vehicle.sum('inquiryCount');
    const averagePrice = await Vehicle.findAll({
      attributes: [
        [fn('AVG', col('price')), 'avgPrice']
      ],
      raw: true
    });

    res.json({
      success: true,
      data: {
        byStatus: stats,
        byType: typeStats,
        totalViews,
        totalInquiries,
        averagePrice: averagePrice[0]?.avgPrice || 0
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching statistics.'
    });
  }
};

// Get featured vehicles
exports.getFeaturedVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.findAll({
      where: { 
        isActive: true,
        featured: true,
        status: 'available'
      },
      limit: 6,
      order: [['createdAt', 'DESC']],
      attributes: { exclude: ['description'] }
    });

    res.json({
      success: true,
      data: { vehicles }
    });
  } catch (error) {
    console.error('Get featured vehicles error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching featured vehicles.'
    });
  }
};
