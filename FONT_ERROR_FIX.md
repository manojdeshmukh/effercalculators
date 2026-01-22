# Fix: Font Import Error with @expo/vector-icons

## Issue
Error: `Unable to resolve module` for font files in `@expo/vector-icons` (SimpleLineIcons.ttf)

This is a known issue with `@expo/vector-icons` version 14.x in Expo SDK 54.

## Fix Applied
✅ Changed the import pattern in `App.tsx` from:
```typescript
import { Ionicons } from '@expo/vector-icons';
```

To the recommended SDK 54 pattern:
```typescript
import Ionicons from '@expo/vector-icons/Ionicons';
```

## Why This Works
- The direct import path (`@expo/vector-icons/Ionicons`) only loads the Ionicons font, not all icon sets
- This avoids Metro bundler trying to process unused icon fonts (like SimpleLineIcons)
- This is the recommended pattern for Expo SDK 54

## Next Steps

1. **Clear Metro cache and restart:**
   ```bash
   npm start -- --clear
   ```

2. **If error persists, try:**
   ```bash
   # Stop server
   lsof -ti:8081 | xargs kill -9 2>/dev/null
   
   # Clear all caches
   rm -rf .expo
   rm -rf node_modules/.cache
   rm -rf $TMPDIR/metro-*
   
   # Restart
   npm start -- --clear
   ```

3. **On iPad:**
   - Close Expo Go completely
   - Reopen Expo Go
   - Reconnect to the app

## Alternative Solutions (if above doesn't work)

### Option 1: Use expo-font with useFonts hook
If you still have issues, you can explicitly load fonts:

```typescript
import { useFonts } from 'expo-font';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function App() {
  const [fontsLoaded] = useFonts({
    ...Ionicons.font,
  });

  if (!fontsLoaded) {
    return null; // or a loading screen
  }

  // ... rest of your app
}
```

### Option 2: Configure fonts in app.json
Add font configuration to `app.json`:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-font",
        {
          "fonts": []
        }
      ]
    ]
  }
}
```

However, this shouldn't be necessary with the direct import fix.

## Verification

After applying the fix, verify:
- ✅ No font import errors in terminal
- ✅ Icons display correctly in the app
- ✅ App loads on iPad without errors

## Reference
- [Expo Vector Icons Documentation](https://docs.expo.dev/guides/icons/)
- [Expo SDK 54 Migration Guide](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/)
