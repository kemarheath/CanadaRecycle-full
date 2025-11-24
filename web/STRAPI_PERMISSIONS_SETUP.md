# Strapi API Permissions Setup

## ⚠️ IMPORTANT: Configure These Permissions Before Testing

After Strapi starts at `http://localhost:1337`, you **MUST** configure public API permissions:

### Step 1: Create Admin Account
1. Go to `http://localhost:1337/admin`
2. Create your admin account
3. Login to the admin panel

### Step 2: Configure Public Permissions

Navigate to: **Settings** → **Users & Permissions** → **Roles** → **Public**

Enable the following permissions:

#### ✅ Impact-story
- [x] find
- [x] findOne

#### ✅ Dropoff-location
- [x] find
- [x] findOne

#### ✅ Site-statistic
- [x] find

#### ✅ Electronics-submission
- [x] create

#### ✅ Vehicle-donation
- [x] create

#### ⚪ Chat-message (Optional)
- [ ] create

### Step 3: Save Changes
Click **Save** button at the top right

---

## 🧪 Test API Endpoints

After configuring permissions, test these endpoints:

### Get Impact Stories
```bash
curl http://localhost:1337/api/impact-stories
```

### Get Drop-off Locations
```bash
curl http://localhost:1337/api/dropoff-locations
```

### Get Site Statistics
```bash
curl http://localhost:1337/api/site-statistic
```

---

## ✅ Verification Checklist

- [ ] Strapi running at `http://localhost:1337`
- [ ] Admin account created
- [ ] Public permissions configured
- [ ] API endpoints tested and working
- [ ] CORS configured for `http://localhost:5173`
- [ ] Frontend `.env` file has `VITE_STRAPI_URL=http://localhost:1337`

---

## 🚀 Start Frontend

Once Strapi is configured:

```bash
npm run dev
```

Frontend will start at `http://localhost:3033`

---

## 📝 What Changed in Frontend

1. **ImpactStories.tsx** - Now fetches stories and stats from Strapi
2. **RecycleForm.tsx** - Fetches dropoff locations and submits to Strapi
3. **VehicleDonation.tsx** - Submits vehicle donations to Strapi
4. **services/strapiService.ts** - New API service layer
5. **.env** - Configuration file with Strapi URL

---

## 🔍 Troubleshooting

### CORS Error
- Verify `server/config/middlewares.ts` has correct frontend URL
- Restart Strapi after changing middleware config

### 403 Forbidden
- Check public permissions are enabled in Strapi admin
- Verify you clicked "Save" after enabling permissions

### Connection Refused
- Ensure Strapi is running on port 1337
- Check `.env` has correct `VITE_STRAPI_URL`

### Data Not Showing
- Verify bootstrap seeded data (check Strapi logs)
- Check Content Manager in Strapi admin for data
- Look at browser console for API errors

---

**Ready to test the full integration!** 🎉
