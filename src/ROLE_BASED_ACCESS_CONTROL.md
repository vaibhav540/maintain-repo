# Role-Based Access Control Implementation

## Overview
This implementation adds role-based access control to the Hero AI Platform, restricting certain features based on user roles.

## User Roles

### Admin Role
- **Full access** to all features
- **Admin Accounts:**
  - `genaidemo@atgeirsolutions.com` / `AtgeirAdmin@1234`
  - `hero_motorcorp_limited@hero.com` / `@GenaiDemo9933`

### User Role
- **Limited access** - restricted from certain features
- **User Accounts:**
  - `cloud_dev_test@atgeirsolutions.com` / `AtgeirAdmin@1234`
  - `ui_dev_test@atgeirsolutions.com` / `AtgeirAdmin@1234`

## Restricted Features for User Role

1. **Image Training Tab** - Hidden from searchbar tabs
2. **File Upload via Attachment Icon** - Hidden from searchbar

## Implementation Details

### Files Modified

1. **`src/utils/roleUtils.js`** - New utility file for role management
2. **`src/redux/actions.js`** - Added `setUserRole` action
3. **`src/redux/reducers.js`** - Added user role to state management
4. **`src/components/auth/HeroLoginScreen.jsx`** - Updated authentication logic
5. **`src/components/Chat.jsx`** - Conditional rendering of restricted features
6. **`src/components/Main.jsx`** - Conditional rendering of Image Training card
7. **`src/components/auth/ProtectedRoute.jsx`** - Updated route protection
8. **`src/Routes/routes.jsx`** - Added permission-based route protection
9. **`src/components/layout/Navbar.jsx`** - Added role indicator

### Key Functions

#### `getUserRole(email, password)`
- Determines user role based on email/password combination
- Returns `'admin'`, `'user'`, or `null` for invalid credentials

#### `hasPermission(userRole, feature)`
- Checks if a user has permission for a specific feature
- Features: `'imageTraining'`, `'fileUpload'`
- Returns `true` or `false`

### Redux State
```javascript
{
  accountDetails: { email, name },
  userRole: 'admin' | 'user' | null,
  // ... other state
}
```

## Testing

### Admin User Test
1. Login with `genaidemo@atgeirsolutions.com` / `AtgeirAdmin@1234`
2. Verify role indicator shows "ADMIN"
3. Verify Image Training tab is visible
4. Verify attachment icon is visible

### User Role Test
1. Login with `cloud_dev_test@atgeirsolutions.com` / `AtgeirAdmin@1234`
2. Verify role indicator shows "USER"
3. Verify Image Training tab is hidden
4. Verify attachment icon is hidden
5. Verify Image Training card is hidden from main page

## Console Logging
The implementation includes console logging for debugging:
- Authentication attempts and results
- Permission checks and results
- Role assignments

## Security Notes
- Role information is stored in Redux state (client-side)
- For production, consider server-side role validation
- Passwords are currently hardcoded (should be moved to secure backend) 