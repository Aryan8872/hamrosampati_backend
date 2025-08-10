'use strict';

const { UUIDV4 } = require('sequelize');
const { LISTING_TYPES, PROPERTY_TYPES, FURNISHING_TYPES, STATUS_TYPES } = require('../utils/propertyTypes');




function randomEnumValue(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateDummyProperties(count) {
  const properties = [];
  for (let i = 0; i < count; i++) {
    properties.push({
      propertyId: UUIDV4(),
      propertyName: `Sample Property ${i + 1}`,
      propertyType: randomEnumValue(PROPERTY_TYPES),
      listingType: randomEnumValue(LISTING_TYPES),
      propertyPrice: (100000 + Math.floor(Math.random() * 900000)).toString(),
      areaTotal: parseFloat((50 + Math.random() * 250).toFixed(2)),
      bedrooms: Math.floor(Math.random() * 5) + 1,
      bathrooms: Math.floor(Math.random() * 3) + 1,
      kitchens: Math.floor(Math.random() * 2) + 1,
      floorCount: Math.floor(Math.random() * 5) + 1,
      furnishingStatus: randomEnumValue(FURNISHING_TYPES),
      yearBuilt: (1990 + Math.floor(Math.random() * 35)).toString(),
      address: `Street ${i + 1}, Sample Area`,
      city: `City ${Math.floor(i / 5) + 1}`,
      district: `District ${Math.floor(i / 3) + 1}`,
      latitude: 27.7 + Math.random() * 0.2,
      longitude: 85.3 + Math.random() * 0.2,
      status: randomEnumValue(STATUS_TYPES),
      images: [`/images/property-${i + 1}-1.jpg`, `/images/property-${i + 1}-2.jpg`],
      isDeleted: false,
      createdAt: new Date(),
      updatedAt: null,
    });
  }
  return properties;
}

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const properties = generateDummyProperties(20);
    await queryInterface.bulkInsert('Properties', properties, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Properties', null, {});
  }
};
