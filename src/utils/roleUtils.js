// Role-based access control utilities aligned with backend roles

export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  EXTERNAL: 'external',
  INTERNAL: 'internal'
};

// Feature keys used across the app: imageQuery, videoQuery, imageTraining, fileUpload, manageUsers
const FEATURE_PERMISSIONS = {
  [ROLES.SUPER_ADMIN]: {
    imageQuery: true,
    videoQuery: true,
    imageTraining: true,
    fileUpload: true,
    manageUsers: true,
  },
  [ROLES.ADMIN]: {
    imageQuery: true,
    videoQuery: true,
    imageTraining: true,
    fileUpload: true,
    manageUsers: false,
  },
  [ROLES.EXTERNAL]: {
    imageQuery: false,
    videoQuery: false,
    imageTraining: true,
    fileUpload: true,
    manageUsers: false,
  },
  [ROLES.INTERNAL]: {
    imageQuery: true,
    videoQuery: true,
    imageTraining: false,
    fileUpload: false,
    manageUsers: false,
  }
};

/**
 * Check if user has permission for a specific feature
 * @param {string} userRole - The user's role (super_admin | admin | external | internal)
 * @param {string} feature - The feature key to check permission for
 * @returns {boolean}
 */
export const hasPermission = (userRole, feature) => {
  if (!userRole) return false;
  const roleKey = (userRole || '').toString().toLowerCase();
  // normalize role mapping (ensure we use internal keys)
  const mappingRole =
    roleKey === 'super_admin' ? ROLES.SUPER_ADMIN :
    roleKey === 'admin' ? ROLES.ADMIN :
    roleKey === 'external' ? ROLES.EXTERNAL :
    roleKey === 'internal' ? ROLES.INTERNAL :
    null;

  if (!mappingRole) return false;

  // allow flexibility in feature key casing
  const f = (feature || '').toString().trim();

  return !!FEATURE_PERMISSIONS[mappingRole][f];
};