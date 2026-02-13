const sequelize = require('../config/database');
const { Admin, Vehicle, Inquiry, Branding } = require('../models');

const generateVIN = () => {
  const chars = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789';
  let vin = '';
  for (let i = 0; i < 17; i++) {
    vin += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return vin;
};

// Real vehicle images from Unsplash
const vehicleImages = {
  cars: [
    'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
    'https://images.unsplash.com/photo-1555215695-3004980adade?w=800',
    'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800',
    'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800'
  ],
  vans: [
    'https://images.unsplash.com/photo-1586191582118-274e9774125c?w=800',
    'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800'
  ],
  bikes: [
    'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800',
    'https://images.unsplash.com/photo-1558981806-ec527fa84c3d?w=800',
    'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800'
  ],
  electric: [
    'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800',
    'https://images.unsplash.com/photo-1614200179396-230562798871?w=800',
    'https://images.unsplash.com/photo-1662427967670-24c06e532c94?w=800'
  ],
  motorhomes: [
    'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800'
  ],
  caravans: [
    'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800'
  ],
  trucks: [
    'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800'
  ],
  farm: [
    'https://images.unsplash.com/photo-1535058353449-5e798a6d8758?w=800'
  ],
  electricbikes: [
    'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800'
  ],
  classic: [
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
    'https://images.unsplash.com/photo-1503376763036-066120622c74?w=800'
  ]
};

const getImage = (type, index = 0) => {
  const images = vehicleImages[type] || vehicleImages.cars;
  return images[index % images.length];
};

const sampleVehicles = [
  // Cars
  {
    vin: generateVIN(),
    make: 'Toyota',
    model: 'Corolla',
    year: 2022,
    mileage: 15000,
    engine: '1.8L 4-Cylinder',
    fuelType: 'petrol',
    transmission: 'automatic',
    color: 'White',
    price: 18999,
    currency: 'GBP',
    vehicleType: 'Cars',
    status: 'available',
    location: 'London Branch',
    city: 'London',
    country: 'UK',
    description: 'Excellent Toyota Corolla with full service history. Low mileage and ULEZ compliant. Perfect family hatchback with excellent fuel economy.',
    features: ['Bluetooth', 'Reverse Camera', 'Cruise Control', 'Apple CarPlay', 'Lane Assist', 'LED Headlights'],
    photos: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
      'https://images.unsplash.com/photo-1555215695-3004980adade?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'BMW',
    model: '3 Series',
    year: 2021,
    mileage: 28000,
    engine: '2.0L Turbo Diesel',
    fuelType: 'diesel',
    transmission: 'automatic',
    color: 'Black',
    price: 32999,
    currency: 'GBP',
    vehicleType: 'Cars',
    status: 'available',
    location: 'Manchester Branch',
    city: 'Manchester',
    country: 'UK',
    description: 'Stunning BMW 320d M Sport. Full leather interior, sat nav, and parking sensors. Premium driving experience.',
    features: ['Leather Seats', 'Sat Nav', 'Parking Sensors', 'Heated Seats', 'Sports Mode', 'M Sport Package'],
    photos: [
      'https://images.unsplash.com/photo-1555215695-3004980adade?w=800',
      'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2023,
    mileage: 8000,
    engine: '1.5L Hybrid',
    fuelType: 'hybrid',
    transmission: 'automatic',
    color: 'Silver',
    price: 42999,
    currency: 'GBP',
    vehicleType: 'Cars',
    status: 'available',
    location: 'Birmingham Branch',
    city: 'Birmingham',
    country: 'UK',
    description: 'Brand new Mercedes C200 with premium interior and advanced safety features. Executive elegance.',
    features: ['Premium Sound', 'Sunroof', 'Ambient Lighting', 'Wireless Charging', '360 Camera', 'MBUX System'],
    photos: [
      'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800',
      'https://images.unsplash.com/photo-1555215695-3004980adade?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'Audi',
    model: 'A4',
    year: 2022,
    mileage: 18000,
    engine: '2.0L TDI',
    fuelType: 'diesel',
    transmission: 'automatic',
    color: 'Blue',
    price: 29999,
    currency: 'GBP',
    vehicleType: 'Cars',
    status: 'available',
    location: 'Leeds Branch',
    city: 'Leeds',
    country: 'UK',
    description: 'Audi A4 S Line with virtual cockpit and Bang and Olufsen sound system. German engineering excellence.',
    features: ['Virtual Cockpit', 'B and O Sound', 'LED Lights', 'Keyless Entry', 'Audi Connect', 'Phone Box'],
    photos: [
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800',
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800'
    ],
    featured: false
  },
  {
    vin: generateVIN(),
    make: 'Volkswagen',
    model: 'Golf',
    year: 2022,
    mileage: 22000,
    engine: '1.5L TSI',
    fuelType: 'petrol',
    transmission: 'manual',
    color: 'Grey',
    price: 22499,
    currency: 'GBP',
    vehicleType: 'Cars',
    status: 'available',
    location: 'Bristol Branch',
    city: 'Bristol',
    country: 'UK',
    description: 'Volkswagen Golf R-Line with digital instruments and wireless app connect. The definitive compact hatchback.',
    features: ['Digital Cockpit', 'Wireless CarPlay', 'Sports Seats', 'Adaptive Cruise', 'Blind Spot Monitor'],
    photos: [
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800',
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800'
    ],
    featured: false
  },
  {
    vin: generateVIN(),
    make: 'Ford',
    model: 'Focus',
    year: 2022,
    mileage: 16500,
    engine: '1.0L EcoBoost',
    fuelType: 'petrol',
    transmission: 'automatic',
    color: 'Red',
    price: 19999,
    currency: 'GBP',
    vehicleType: 'Cars',
    status: 'available',
    location: 'London Branch',
    city: 'London',
    country: 'UK',
    description: 'Ford Focus ST-Line with sporty styling and excellent handling. Practical family car with driving fun.',
    features: ['SYNC 4', 'Wireless Charging', 'B and O Audio', 'Lane Keeping', 'Auto High Beam'],
    photos: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800'
    ],
    featured: false
  },
  // Vans
  {
    vin: generateVIN(),
    make: 'Ford',
    model: 'Transit',
    year: 2022,
    mileage: 35000,
    engine: '2.0L EcoBlue',
    fuelType: 'diesel',
    transmission: 'manual',
    color: 'White',
    price: 28999,
    currency: 'GBP',
    vehicleType: 'Vans',
    status: 'available',
    location: 'London Branch',
    city: 'London',
    country: 'UK',
    description: 'Ford Transit 350 LWB. High roof, crew cab, excellent condition. The UK best-selling van.',
    features: ['Bulkhead', 'Ply Lining', 'Cruise Control', 'Ford SYNC', 'Rear Camera', 'Parking Sensors'],
    photos: [
      'https://images.unsplash.com/photo-1586191582118-274e9774125c?w=800',
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'Volkswagen',
    model: 'Transporter',
    year: 2021,
    mileage: 42000,
    engine: '2.0L TDI',
    fuelType: 'diesel',
    transmission: 'automatic',
    color: 'Grey',
    price: 31999,
    currency: 'GBP',
    vehicleType: 'Vans',
    status: 'available',
    location: 'Glasgow Branch',
    city: 'Glasgow',
    country: 'UK',
    description: 'VW Transporter T6.1 Highline with pop-top roof and camper conversion. The iconic van.',
    features: ['Pop Top', 'Camper Conversion', 'Solar Panel', 'Webasto Heating', 'Leisure Battery', 'Inverter'],
    photos: [
      'https://images.unsplash.com/photo-1586191582118-274e9774125c?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'Mercedes-Benz',
    model: 'Sprinter',
    year: 2023,
    mileage: 12000,
    engine: '2.1L CDI',
    fuelType: 'diesel',
    transmission: 'automatic',
    color: 'White',
    price: 45999,
    currency: 'GBP',
    vehicleType: 'Vans',
    status: 'available',
    location: 'Birmingham Branch',
    city: 'Birmingham',
    country: 'UK',
    description: 'Mercedes Sprinter 519 with auto gearbox and premium interior. Premium large van experience.',
    features: ['Auto Gearbox', 'Premium Interior', 'Air Suspension', 'MBUX System', 'Parktronic', 'Comfort Seats'],
    photos: [
      'https://images.unsplash.com/photo-1586191582118-274e9774125c?w=800'
    ],
    featured: false
  },
  // Motorbikes
  {
    vin: generateVIN(),
    make: 'Yamaha',
    model: 'MT-07',
    year: 2022,
    mileage: 5000,
    engine: '689cc CP2',
    fuelType: 'petrol',
    transmission: 'manual',
    color: 'Blue',
    price: 7499,
    currency: 'GBP',
    vehicleType: 'Bikes',
    status: 'available',
    location: 'London Moto',
    city: 'London',
    country: 'UK',
    description: 'Yamaha MT-07 with aggressive styling and torquey parallel twin engine. The ultimate urban warrior.',
    features: ['Quick Shifter', 'Traction Control', 'ABS', 'LED Lights', 'Adjustable Suspension', 'Assist Slipper Clutch'],
    photos: [
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800',
      'https://images.unsplash.com/photo-1558981806-ec527fa84c3d?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'Honda',
    model: 'CBR1000RR',
    year: 2021,
    mileage: 8000,
    engine: '999cc Inline-4',
    fuelType: 'petrol',
    transmission: 'manual',
    color: 'Red',
    price: 14499,
    currency: 'GBP',
    vehicleType: 'Bikes',
    status: 'available',
    location: 'Manchester Moto',
    city: 'Manchester',
    country: 'UK',
    description: 'Honda Fireblade SP. Ultimate superbike with Ohlins suspension. Track weapon ready.',
    features: ['Ohlins Suspension', 'Quickshifter', 'Launch Control', 'Cornering ABS', 'TFT Display', 'Titanium Exhaust'],
    photos: [
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800',
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'Triumph',
    model: 'Street Triple',
    year: 2023,
    mileage: 2000,
    engine: '765cc Triple',
    fuelType: 'petrol',
    transmission: 'manual',
    color: 'Yellow',
    price: 9499,
    currency: 'GBP',
    vehicleType: 'Bikes',
    status: 'available',
    location: 'Bristol Moto',
    city: 'Bristol',
    country: 'UK',
    description: 'Triumph Street Triple RS. Aggressive triple engine with razor-sharp handling. Naked bike perfection.',
    features: ['Quickshifter', 'Ride Modes', 'TFT Display', 'Brembo Brakes', 'LED Lighting', 'Show Suspension'],
    photos: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c3d?w=800',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800'
    ],
    featured: false
  },
  // Electric Vehicles
  {
    vin: generateVIN(),
    make: 'Tesla',
    model: 'Model 3',
    year: 2023,
    mileage: 6000,
    engine: 'Dual Motor AWD',
    fuelType: 'electric',
    transmission: 'automatic',
    color: 'Pearl White',
    price: 42999,
    currency: 'GBP',
    vehicleType: 'Electric',
    status: 'available',
    location: 'London EV Center',
    city: 'London',
    country: 'UK',
    description: 'Tesla Model 3 Long Range. 360 mile range with Full Self-Driving capability. The EV revolution.',
    features: ['Autopilot', 'Full Self-Driving', 'Glass Roof', 'Premium Audio', 'Supercharging', 'Navigate on Autopilot'],
    photos: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800',
      'https://images.unsplash.com/photo-1614200179396-230562798871?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'BMW',
    model: 'i4',
    year: 2022,
    mileage: 10000,
    engine: 'Dual Motor',
    fuelType: 'electric',
    transmission: 'automatic',
    color: 'Blue',
    price: 52999,
    currency: 'GBP',
    vehicleType: 'Electric',
    status: 'available',
    location: 'Birmingham EV',
    city: 'Birmingham',
    country: 'UK',
    description: 'BMW i4 M50. Sporty electric gran coupe with 365 mile range. Bavarian electric excellence.',
    features: ['M Sport Differential', 'Adaptive Suspension', 'Head-Up Display', 'Parking Assistant', 'Harman Kardon Sound'],
    photos: [
      'https://images.unsplash.com/photo-1614200179396-230562798871?w=800',
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'Polestar',
    model: '2',
    year: 2023,
    mileage: 5000,
    engine: 'Single Motor',
    fuelType: 'electric',
    transmission: 'automatic',
    color: 'Silver',
    price: 39999,
    currency: 'GBP',
    vehicleType: 'Electric',
    status: 'available',
    location: 'Manchester EV',
    city: 'Manchester',
    country: 'UK',
    description: 'Polestar 2 Single Motor. Scandinavian design with 335 mile range. Pure electric performance.',
    features: ['Google Built-In', 'Pilot Assist', 'WeaveTech Seats', 'Harman Kardon Sound', 'Wireless Phone Charging'],
    photos: [
      'https://images.unsplash.com/photo-1662427967670-24c06e532c94?w=800',
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800'
    ],
    featured: false
  },
  {
    vin: generateVIN(),
    make: 'Hyundai',
    model: 'Ioniq 5',
    year: 2022,
    mileage: 12000,
    engine: 'Dual Motor AWD',
    fuelType: 'electric',
    transmission: 'automatic',
    color: 'Grey',
    price: 44999,
    currency: 'GBP',
    vehicleType: 'Electric',
    status: 'available',
    location: 'London EV Center',
    city: 'London',
    country: 'UK',
    description: 'Hyundai Ioniq 5. Retro-futuristic design with 300 mile range. 350kW charging capability.',
    features: ['350kW Charging', 'Vehicle-to-Load', 'Relaxation Seats', '12.3-inch Screens', 'Blind View Monitor'],
    photos: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800'
    ],
    featured: false
  },
  // Motorhomes
  {
    vin: generateVIN(),
    make: 'Hymer',
    model: 'B-Class',
    year: 2022,
    mileage: 15000,
    engine: '2.2L Diesel',
    fuelType: 'diesel',
    transmission: 'automatic',
    color: 'White',
    price: 78999,
    currency: 'GBP',
    vehicleType: 'Motorhomes',
    status: 'available',
    location: 'Southampton RV',
    city: 'Southampton',
    country: 'UK',
    description: 'Hymer B-Class ModernComfort. 4-berth motorhome with hydraulic leveling. Luxury touring.',
    features: ['Hydraulic Leveling', 'Solar Panels', 'Awning', 'Reversing Camera', 'Alde Heating', 'Skyroof'],
    photos: [
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'Bailey',
    model: 'Alliance',
    year: 2023,
    mileage: 5000,
    engine: '2.0L Diesel',
    fuelType: 'diesel',
    transmission: 'manual',
    color: 'White',
    price: 65999,
    currency: 'GBP',
    vehicleType: 'Motorhomes',
    status: 'available',
    location: 'Bristol RV',
    city: 'Bristol',
    country: 'UK',
    description: 'Bailey Alliance 66-2. 4-berth with twin fixed beds and large lounge. British quality.',
    features: ['Twin Fixed Beds', 'Large Lounge', 'Truma Heating', 'External BBQ Point', 'TV Package', 'Midi Heki'],
    photos: [
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800'
    ],
    featured: false
  },
  // Caravans
  {
    vin: generateVIN(),
    make: 'Swift',
    model: 'Conqueror',
    year: 2022,
    mileage: 0,
    engine: null,
    fuelType: null,
    transmission: null,
    color: 'White',
    price: 34999,
    currency: 'GBP',
    vehicleType: 'Caravans',
    status: 'available',
    location: 'Brighton Caravans',
    city: 'Brighton',
    country: 'UK',
    description: 'Swift Conqueror 580. 4-berth end washroom with island bed. Award-winning design.',
    features: ['Island Bed', 'End Washroom', 'Alde Heating', 'Solar Panel', 'Awning', 'External Gas Point'],
    photos: [
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'Elddis',
    model: 'Accordo',
    year: 2023,
    mileage: 0,
    engine: null,
    fuelType: null,
    transmission: null,
    color: 'White',
    price: 24999,
    currency: 'GBP',
    vehicleType: 'Caravans',
    status: 'available',
    location: 'Leeds Caravans',
    city: 'Leeds',
    country: 'UK',
    description: 'Elddis Accordo 125. 2-berth with front lounge and washroom. Compact and practical.',
    features: ['Front Lounge', 'Washroom', 'Truma DUO Control', 'LED Lighting', 'Wheel Lock', 'Mains Connection'],
    photos: [
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800'
    ],
    featured: false
  },
  // Trucks
  {
    vin: generateVIN(),
    make: 'Volvo',
    model: 'FH16',
    year: 2021,
    mileage: 120000,
    engine: '16L Diesel',
    fuelType: 'diesel',
    transmission: 'automatic',
    color: 'Blue',
    price: 125000,
    currency: 'GBP',
    vehicleType: 'Trucks',
    status: 'available',
    location: 'Midlands Trucks',
    city: 'Birmingham',
    country: 'UK',
    description: 'Volvo FH16 750 8x4 Tridem. Heavy haulage specification with I-Shift. King of the road.',
    features: ['I-Shift', 'Globetrotter Cab', 'Adaptive Cruise', 'Lane Keeping', 'Fleet Management', 'Diesel Particulate Filter'],
    photos: [
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'DAF',
    model: 'XF',
    year: 2022,
    mileage: 85000,
    engine: '12.9L Diesel',
    fuelType: 'diesel',
    transmission: 'automatic',
    color: 'White',
    price: 115000,
    currency: 'GBP',
    vehicleType: 'Trucks',
    status: 'available',
    location: 'Scotland Trucks',
    city: 'Edinburgh',
    country: 'UK',
    description: 'DAF XF 510 Space Cab. 4x2 tractor unit with fuel-efficient engine. British haulier favorite.',
    features: ['Space Cab', 'Lane Departure', 'Adaptive Cruise', 'DAB Radio', 'Refrigerated Unit', 'Full aerodynamic kit'],
    photos: [
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800'
    ],
    featured: false
  },
  // Farm/Plant
  {
    vin: generateVIN(),
    make: 'John Deere',
    model: '8R',
    year: 2022,
    mileage: 1500,
    engine: '9.0L Diesel',
    fuelType: 'diesel',
    transmission: 'automatic',
    color: 'Green',
    price: 450000,
    currency: 'GBP',
    vehicleType: 'Farm',
    status: 'available',
    location: 'Farm Machinery Center',
    city: 'Norwich',
    country: 'UK',
    description: 'John Deere 8R 410. Large frame tractor with autonomous guidance. Modern farming technology.',
    features: ['AutoTrac', 'CommandCenter', 'Hydraulics', 'Front Loader', '360 Lights', 'StarFire Receiver'],
    photos: [
      'https://images.unsplash.com/photo-1535058353449-5e798a6d8758?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'Caterpillar',
    model: '320',
    year: 2021,
    mileage: 2500,
    engine: '4.4L Diesel',
    fuelType: 'diesel',
    transmission: 'automatic',
    color: 'Yellow',
    price: 180000,
    currency: 'GBP',
    vehicleType: 'Farm',
    status: 'available',
    location: 'Plant Depot',
    city: 'Liverpool',
    country: 'UK',
    description: 'Caterpillar 320 GC Excavator. Medium excavator with excellent fuel economy. CAT reliability.',
    features: ['Dig Mode', '360 Camera', 'Grade Assist', 'PayLoad System', 'Cat Grade', 'Auxiliary Hydraulics'],
    photos: [
      'https://images.unsplash.com/photo-1535058353449-5e798a6d8758?w=800'
    ],
    featured: false
  },
  // Electric Bikes
  {
    vin: generateVIN(),
    make: 'Specialized',
    model: 'Turbo Vado',
    year: 2023,
    mileage: 500,
    engine: '250W Motor',
    fuelType: 'electric',
    transmission: 'automatic',
    color: 'Red',
    price: 3499,
    currency: 'GBP',
    vehicleType: 'Electric bikes',
    status: 'available',
    location: 'London E-Bikes',
    city: 'London',
    country: 'UK',
    description: 'Specialized Turbo Vado 5.0. Premium electric bike with 80 mile range. Commuter excellence.',
    features: ['250W Motor', '80 Mile Range', 'Integrated Lights', 'GPS Tracking', 'Fenders', 'Rack'],
    photos: [
      'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800'
    ],
    featured: true
  },
  {
    vin: generateVIN(),
    make: 'Giant',
    model: 'FastRoad',
    year: 2023,
    mileage: 200,
    engine: '250W Motor'