/**
 * electronics-submission controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::electronics-submission.electronics-submission', ({ strapi }) => ({
  async create(ctx) {
    // Generate unique reference ID
    const referenceId = `EL-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    
    ctx.request.body.data.referenceId = referenceId;
    
    const response = await super.create(ctx);
    
    // Update site statistics
    try {
      const stats = await strapi.entityService.findMany('api::site-statistic.site-statistic');
      if (stats) {
        const totalItems = ctx.request.body.data.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0;
        await strapi.entityService.update('api::site-statistic.site-statistic', stats.id, {
          data: {
            itemsRecycled: (stats.itemsRecycled || 0) + totalItems
          }
        });
      }
    } catch (error) {
      strapi.log.error('Failed to update statistics:', error);
    }
    
    return response;
  }
}));
