/**
 * vehicle-donation controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::vehicle-donation.vehicle-donation', ({ strapi }) => ({
  async create(ctx) {
    // Generate unique reference ID
    const referenceId = `VD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    
    ctx.request.body.data.referenceId = referenceId;
    
    const response = await super.create(ctx);
    
    // Update site statistics
    try {
      const stats = await strapi.entityService.findMany('api::site-statistic.site-statistic');
      if (stats) {
        await strapi.entityService.update('api::site-statistic.site-statistic', stats.id, {
          data: {
            vehiclesDonated: (stats.vehiclesDonated || 0) + 1
          }
        });
      }
    } catch (error) {
      strapi.log.error('Failed to update statistics:', error);
    }
    
    return response;
  }
}));
