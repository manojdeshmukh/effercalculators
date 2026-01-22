# How to Add Your Company Logo

## Quick Steps

### 1. Prepare Your Logo
- Format: PNG (with transparent background recommended) or JPG
- Recommended size: 200x60 pixels for header
- Save as: `company-logo.png`

### 2. Add Logo to Project
Place your logo file here:
```
/Users/manojdeshmukh/Cursor/EfferCalculators/assets/images/logos/company-logo.png
```

You can drag and drop your logo file into this folder using Finder or VS Code/Cursor.

### 3. Update the Code

Open `src/components/CompanyLogo.tsx` and uncomment the image loading code:

**Find this section (around line 26):**
```typescript
// If you have a logo image file, uncomment this:
/*
try {
  const logo = require('../../assets/images/logos/company-logo.png');
  return (
    <View style={styles.container}>
      <Image
        source={logo}
        style={{
          width: currentSize.width,
          height: currentSize.height,
        }}
        resizeMode="contain"
      />
    </View>
  );
} catch (error) {
  // Fallback to text logo if image not found
}
*/
```

**Uncomment it (remove the /* and */)**:
```typescript
// If you have a logo image file, uncomment this:
try {
  const logo = require('../../assets/images/logos/company-logo.png');
  return (
    <View style={styles.container}>
      <Image
        source={logo}
        style={{
          width: currentSize.width,
          height: currentSize.height,
        }}
        resizeMode="contain"
      />
    </View>
  );
} catch (error) {
  // Fallback to text logo if image not found
}
```

### 4. Update Company Name

If you want to keep the text-based logo or change the company name, edit `App.tsx`:

```typescript
headerTitle: () => <CompanyLogo size="small" companyName="Your Company Name" />,
```

### 5. Restart the App

If the logo doesn't appear immediately:
```bash
# In terminal, press Ctrl+C to stop the server, then:
npm start
```

---

## Using Logo from URL

If your logo is hosted online, you can use it directly:

**Edit `src/components/CompanyLogo.tsx`:**
```typescript
return (
  <View style={styles.container}>
    <Image
      source={{ uri: 'https://yourwebsite.com/logo.png' }}
      style={{
        width: currentSize.width,
        height: currentSize.height,
      }}
      resizeMode="contain"
    />
  </View>
);
```

---

## Customization Options

### Change Logo Size in Header

In `App.tsx`, change the size prop:
```typescript
// Options: 'small', 'medium', 'large'
headerTitle: () => <CompanyLogo size="medium" companyName="Effer Calculators" />,
```

### Add Logo to Calculator Screens

Edit `src/components/SIPCalculator.tsx` or `CompoundCalculator.tsx`:

Add at the top of the component (after the title):
```typescript
import CompanyLogo from './CompanyLogo';

// In the JSX, add:
<CompanyLogo size="medium" showText={false} />
```

### White Logo for Dark Backgrounds

If you have a white version of your logo:
1. Save as: `company-logo-white.png`
2. Update the require path in `CompanyLogo.tsx`:
```typescript
const logo = require('../../assets/images/logos/company-logo-white.png');
```

---

## Troubleshooting

### Logo not showing?
1. Check file path: `assets/images/logos/company-logo.png`
2. Check file name is exactly: `company-logo.png` (lowercase)
3. Restart Expo server: Stop (Ctrl+C) and `npm start` again
4. Clear cache: `npm start -- --clear`

### Logo too big/small?
Adjust the dimensions in `CompanyLogo.tsx`:
```typescript
const sizes = {
  small: { width: 120, height: 36, fontSize: 16 },   // Increased from 100x30
  medium: { width: 180, height: 54, fontSize: 20 },  // Increased from 150x45
  large: { width: 240, height: 72, fontSize: 24 },   // Increased from 200x60
};
```

### Logo looks blurry on iPad?
Use a higher resolution image (2x or 3x):
- For 200x60 display size, use 400x120 or 600x180 actual pixels
- Save as @2x or @3x: `company-logo@2x.png`, `company-logo@3x.png`

---

## Current Setup

✅ Logo folder created: `assets/images/logos/`  
✅ Logo component created: `src/components/CompanyLogo.tsx`  
✅ Logo added to app header in: `App.tsx`  
✅ Current display: Text-based "Effer Calculators"  

**Next step:** Add your `company-logo.png` file and uncomment the code!
