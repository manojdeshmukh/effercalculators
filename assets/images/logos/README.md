# Company Logo Assets

## How to Add Your Company Logo

1. **Add your logo file to this folder:**
   - Supported formats: PNG, JPG, SVG
   - Recommended: PNG with transparent background
   - Recommended size: 
     - For header: 200x60px or similar aspect ratio
     - For splash screen: 512x512px

2. **Naming conventions:**
   - `company-logo.png` - Main logo
   - `company-logo-white.png` - White version (for dark backgrounds)
   - `company-logo-small.png` - Small icon version

3. **Example files to add:**
   ```
   assets/images/logos/
   ├── company-logo.png        (your main logo)
   ├── company-logo-white.png  (optional - white version)
   └── company-icon.png        (optional - icon only)
   ```

4. **After adding your logo:**
   - The app will automatically pick it up
   - Restart the Expo server if needed: `npm start`

## Current Usage

The logo is currently used in:
- App header (both calculators)
- About section (if enabled)

## To change logo in code:

Edit the logo import in `App.tsx`:
```typescript
const logo = require('./assets/images/logos/company-logo.png');
```

Or use from URL:
```typescript
<Image source={{ uri: 'https://yourwebsite.com/logo.png' }} />
```
