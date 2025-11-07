export const ROLE_PERMISSIONS = {
  admin:   { canCreate: true, canRead: true, canUpdate: true, canDelete: true },
  manager: { canCreate: false, canRead: true, canUpdate: true, canDelete: false },
  user:    { canCreate: false, canRead: true, canUpdate: false, canDelete: false }
} as const;
