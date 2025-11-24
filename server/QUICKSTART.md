# 🚀 Quick Start Guide

## Step 1: Start Strapi

```bash
cd server
npm install
npm run develop
```

Strapi will start at `http://localhost:1337`

## Step 2: Create Admin Account

1. Navigate to `http://localhost:1337/admin`
2. Fill in the admin registration form
3. Click "Let's start"

## Step 3: Verify Seeded Data

The bootstrap script will automatically create:
- ✅ Site statistics (initial counts)
- ✅ 3 Impact stories
- ✅ 3 Drop-off locations

Navigate to Content Manager to verify.

## Step 4: Configure API Permissions

**Critical for frontend integration!**

1. Go to **Settings** → **Users & Permissions** → **Roles** → **Public**
2. Enable the following permissions:

### Impact-story
- ✅ find
- ✅ findOne

### Dropoff-location
- ✅ find
- ✅ findOne

### Site-statistics
- ✅ find

### Electronics-submission
- ✅ create

### Vehicle-donation
- ✅ create

### Chat-message (optional)
- ✅ create

3. Click **Save**

## Step 5: Test API Endpoints

### Get Impact Stories
```bash
curl http://localhost:1337/api/impact-stories?populate=*
```

### Get Drop-off Locations
```bash
curl http://localhost:1337/api/dropoff-locations
```

### Get Site Statistics
```bash
curl http://localhost:1337/api/site-statistics
```

### Submit Electronics Recycling (POST)
```bash
curl -X POST http://localhost:1337/api/electronics-submissions \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "submissionType": "pickup",
      "status": "pending",
      "items": [{
        "type": "Laptop",
        "brand": "Dell",
        "quantity": 1,
        "condition": "Used - Good",
        "age": 3
      }],
      "contactName": "Test User",
      "contactEmail": "test@example.com",
      "contactPhone": "555-1234",
      "street": "123 Test St",
      "city": "Toronto",
      "province": "ON",
      "postalCode": "M5V 2T6",
      "preferredDate": "2025-12-01",
      "preferredTimeSlot": "Morning (8am - 12pm)"
    }
  }'
```

## Step 6: Enable CORS for Frontend

Edit `server/config/middlewares.ts`:

```typescript
export default [
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:'],
          'img-src': ["'self'", 'data:', 'blob:', 'https://images.unsplash.com'],
          'media-src': ["'self'", 'data:', 'blob:'],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
  {
    name: 'strapi::cors',
    config: {
      origin: ['http://localhost:5173', 'http://localhost:3000'],
      credentials: true,
    },
  },
  'strapi::poweredBy',
  'strapi::logger',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
```

## 📊 Content Types Created

1. **Electronics Submission** - Recycling requests with items and pickup details
2. **Vehicle Donation** - Vehicle donation requests with AI impact analysis
3. **Impact Story** - Community impact stories (with media upload)
4. **Drop-off Location** - Physical locations with geo-coordinates
5. **Chat Message** - Chat conversation logs
6. **Site Statistics** - Overall metrics (single type)

## 🎯 API Endpoints Reference

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/impact-stories` | GET | Get all impact stories |
| `/api/dropoff-locations` | GET | Get drop-off locations |
| `/api/site-statistics` | GET | Get site statistics |
| `/api/electronics-submissions` | POST | Submit electronics recycling |
| `/api/vehicle-donations` | POST | Submit vehicle donation |
| `/api/chat-messages` | POST | Log chat message |

## 🔍 Useful Strapi Features

### Population (Get related data)
```
/api/impact-stories?populate=*
/api/impact-stories?populate=image
```

### Filtering
```
/api/dropoff-locations?filters[isActive][$eq]=true
/api/impact-stories?filters[category][$eq]=Electronics
```

### Sorting
```
/api/impact-stories?sort=createdAt:desc
/api/dropoff-locations?sort=name:asc
```

### Pagination
```
/api/impact-stories?pagination[page]=1&pagination[pageSize]=10
```

## 🛠️ Troubleshooting

### Port Already in Use
```bash
# Kill process on port 1337
lsof -ti:1337 | xargs kill -9
```

### Database Issues
```bash
# Reset database (⚠️ deletes all data)
rm -rf server/.tmp
npm run develop
```

### Permission Denied Errors
- Check that you enabled public permissions in Settings
- Verify CORS configuration

## 📝 Next Steps

1. Update frontend `odooService.ts` to use Strapi endpoints
2. Update frontend `constants.ts` to fetch from Strapi
3. Replace mock data with real API calls
4. Test all form submissions
5. Deploy to production

## 🚀 Production Deployment

1. Set up PostgreSQL database
2. Configure environment variables
3. Build admin panel: `npm run build`
4. Start production: `npm run start`
5. Use PM2 or similar for process management
6. Set up HTTPS with nginx/Caddy

---

**Need help?** Check `STRAPI_SETUP.md` for detailed documentation.
