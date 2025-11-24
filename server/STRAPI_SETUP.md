# Canada Recycle - Strapi API Setup

This Strapi backend provides the API for the Canada Recycle application.

## 📦 Content Types Created

### Collection Types

1. **Electronics Submission** (`electronics-submissions`)
   - Manages electronics recycling requests
   - Tracks pickup/dropoff preferences
   - Stores impact calculations
   - Auto-generates reference IDs

2. **Vehicle Donation** (`vehicle-donations`)
   - Manages vehicle donation requests
   - Stores vehicle details and pickup information
   - Tracks AI impact analysis
   - Auto-generates reference IDs

3. **Impact Story** (`impact-stories`)
   - Community impact stories for the website
   - Supports draft/publish workflow
   - Image upload capability

4. **Drop-off Location** (`dropoff-locations`)
   - Physical recycling drop-off locations
   - Geo-location support
   - Operating hours and accepted items

5. **Chat Message** (`chat-messages`)
   - Logs chat conversations
   - Session tracking

### Single Types

1. **Site Statistics** (`site-statistics`)
   - Overall site metrics
   - Auto-updated on new submissions

## 🚀 Getting Started

### Installation

```bash
cd server
npm install
```

### Development

```bash
npm run develop
```

This will start Strapi on `http://localhost:1337`

### First Run

1. Create your admin account at `http://localhost:1337/admin`
2. The bootstrap script will automatically seed:
   - Initial site statistics
   - 3 impact stories
   - 3 drop-off locations

## 🔑 API Endpoints

After starting Strapi, configure permissions in Settings > Users & Permissions > Public:

### Public Read Access (Enable these for frontend)
- `GET /api/impact-stories` - Get all impact stories
- `GET /api/dropoff-locations` - Get drop-off locations
- `GET /api/site-statistics` - Get site statistics

### Public Create Access (Enable these for form submissions)
- `POST /api/electronics-submissions` - Submit electronics recycling request
- `POST /api/vehicle-donations` - Submit vehicle donation request
- `POST /api/chat-messages` - Log chat messages (optional)

### Admin Only
- All UPDATE, DELETE operations
- `GET` operations for submissions (privacy)

## 📊 Database Schema

### Components

1. **electronics.item**
   - type, brand, quantity, condition, age
   - Used in electronics submissions

2. **impact.data**
   - co2SavedKg, preciousMetalsGrams, toxicWastePreventedKg, description
   - Stores environmental impact calculations

## 🔧 Configuration

### Enable CORS for Frontend

In `config/middlewares.ts`, ensure CORS is configured:

```typescript
export default [
  // ... other middlewares
  {
    name: 'strapi::cors',
    config: {
      origin: ['http://localhost:5173', 'http://localhost:3000'], // Add your frontend URLs
    }
  },
];
```

### Database

Default: SQLite (better-sqlite3)
Production: Configure PostgreSQL or MySQL in `.env`

## 📱 Frontend Integration

### Example: Submit Electronics Recycling

```typescript
const response = await fetch('http://localhost:1337/api/electronics-submissions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    data: {
      submissionType: 'pickup',
      status: 'pending',
      items: [
        {
          type: 'Laptop',
          brand: 'Dell',
          quantity: 2,
          condition: 'Used - Good',
          age: 3
        }
      ],
      contactName: 'John Doe',
      contactEmail: 'john@example.com',
      contactPhone: '555-1234',
      street: '123 Main St',
      city: 'Toronto',
      province: 'ON',
      postalCode: 'M5V 2T6',
      preferredDate: '2025-12-01',
      preferredTimeSlot: 'Morning (8am - 12pm)',
      impactData: {
        co2SavedKg: 15.5,
        preciousMetalsGrams: 2.3,
        toxicWastePreventedKg: 0.8,
        description: 'Great impact!'
      }
    }
  })
});
```

### Example: Get Impact Stories

```typescript
const response = await fetch('http://localhost:1337/api/impact-stories?populate=*');
const { data } = await response.json();
```

## 🛡️ Security Notes

1. **Never expose admin credentials**
2. **Configure rate limiting** for public endpoints
3. **Validate file uploads** if using media library
4. **Use environment variables** for sensitive config
5. **Enable HTTPS** in production

## 📝 Next Steps

1. Start Strapi: `npm run develop`
2. Create admin account
3. Go to Settings > Users & Permissions > Public
4. Enable public access for:
   - `find` and `findOne` on impact-stories, dropoff-locations, site-statistics
   - `create` on electronics-submissions, vehicle-donations
5. Test API endpoints
6. Update frontend services to use Strapi URLs

## 🔄 Migrations

Database migrations are in `database/migrations/`

To run migrations:
```bash
npm run strapi migrate
```

## 📚 Additional Resources

- [Strapi Documentation](https://docs.strapi.io)
- [Strapi REST API](https://docs.strapi.io/dev-docs/api/rest)
- [Strapi Content Types](https://docs.strapi.io/dev-docs/backend-customization/models)
