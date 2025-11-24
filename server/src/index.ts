// import type { Core } from '@strapi/strapi';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    // Seed initial site statistics
    const stats = await strapi.entityService.findMany('api::site-statistic.site-statistic');
    
    if (!stats) {
      await strapi.entityService.create('api::site-statistic.site-statistic', {
        data: {
          itemsRecycled: 12450,
          vehiclesDonated: 832,
          co2Saved: 45000
        }
      });
      strapi.log.info('✅ Site statistics initialized');
    }

    // Seed initial impact stories
    const stories = await strapi.entityService.findMany('api::impact-story.impact-story', {
      limit: 1
    });

    if (!stories || stories.length === 0) {
      const initialStories = [
        {
          title: "Computers for Classrooms",
          description: "Refurbished laptops from a local Toronto office were donated to an after-school coding program for underprivileged youth.",
          imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
          category: "Electronics",
          featured: true,
          publishedAt: new Date()
        },
        {
          title: "The Minivan that Fed a Village",
          description: "The Smith family's donated 2008 Caravan was sold at auction, providing funds to stock the shelves of the North York Food Bank for a month.",
          imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
          category: "Vehicle",
          featured: true,
          publishedAt: new Date()
        },
        {
          title: "Phones for Safety",
          description: "150 old smartphones were securely wiped and repurposed as emergency contact devices for women in shelters.",
          imageUrl: "https://images.unsplash.com/photo-1516387938699-a93567ec168e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
          category: "Electronics",
          featured: true,
          publishedAt: new Date()
        }
      ];

      for (const story of initialStories) {
        await strapi.entityService.create('api::impact-story.impact-story', {
          data: story
        });
      }
      strapi.log.info('✅ Impact stories seeded');
    }

    // Seed initial drop-off locations
    const locations = await strapi.entityService.findMany('api::dropoff-location.dropoff-location', {
      limit: 1
    });

    if (!locations || locations.length === 0) {
      const initialLocations = [
        {
          name: "Downtown Community Centre",
          address: "123 Main St",
          city: "Toronto",
          province: "ON",
          postalCode: "M5V 2T6",
          latitude: 43.6532,
          longitude: -79.3832,
          phoneNumber: "416-555-0100",
          operatingHours: "Monday-Friday: 9am-5pm, Saturday: 10am-3pm",
          isActive: true,
          acceptedItems: ["Smartphones", "Tablets", "Laptops", "Desktops", "Monitors"],
          publishedAt: new Date()
        },
        {
          name: "EcoDepot North",
          address: "456 Industrial Blvd",
          city: "Toronto",
          province: "ON",
          postalCode: "M2N 5V7",
          latitude: 43.7615,
          longitude: -79.4110,
          phoneNumber: "416-555-0200",
          operatingHours: "Monday-Saturday: 8am-6pm",
          isActive: true,
          acceptedItems: ["Smartphones", "Tablets", "Laptops", "Desktops", "Monitors", "Printers", "TVs"],
          publishedAt: new Date()
        },
        {
          name: "TechRetire Hub",
          address: "789 Innovation Way",
          city: "Toronto",
          province: "ON",
          postalCode: "M4W 3L4",
          latitude: 43.6777,
          longitude: -79.3963,
          phoneNumber: "416-555-0300",
          operatingHours: "Tuesday-Sunday: 10am-7pm",
          isActive: true,
          acceptedItems: ["Smartphones", "Tablets", "Laptops", "Game Consoles"],
          publishedAt: new Date()
        }
      ];

      for (const location of initialLocations) {
        await strapi.entityService.create('api::dropoff-location.dropoff-location', {
          data: location
        });
      }
      strapi.log.info('✅ Drop-off locations seeded');
    }

    strapi.log.info('🚀 Bootstrap completed successfully');
  },
};
