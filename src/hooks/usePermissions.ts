import { useAuth } from '../context/AuthContext';

/**
 * Permission Hook for Role-Based Access Control
 *
 * Provides granular permission checks for Admin and Encoder roles
 */

export interface ModulePermissions {
  canCreate: boolean;
  canView: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  canApprove?: boolean;
  canMarkPaid?: boolean;
  canMarkRemitted?: boolean;
}

/**
 * Permission definitions for each user role
 */
const rolePermissions: Record<'admin' | 'encoder' | 'user', Record<string, ModulePermissions>> = {
  admin: {
    trucks: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: true,
    },
    fuel: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: true,
    },
    maintenance: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: true,
    },
    employees: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: true,
    },
    payroll: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: false,
      canApprove: true,
      canMarkPaid: true,
    },
    contributions: {
      canCreate: false, // Auto-generated
      canView: true,
      canUpdate: false,
      canDelete: false,
      canMarkRemitted: true,
    },
    compliance: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: true,
    },
    reports: {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
    },
  },
  encoder: {
    trucks: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: false,
    },
    fuel: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: false,
    },
    maintenance: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: false,
    },
    employees: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: false,
    },
    payroll: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: false,
      canApprove: false,
      canMarkPaid: false,
    },
    contributions: {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
      canMarkRemitted: false,
    },
    compliance: {
      canCreate: true,
      canView: true,
      canUpdate: true,
      canDelete: false,
    },
    reports: {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
    },
  },
  user: {
    // Default user role (fallback) - view only
    trucks: {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
    },
    fuel: {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
    },
    maintenance: {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
    },
    employees: {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
    },
    payroll: {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
      canApprove: false,
      canMarkPaid: false,
    },
    contributions: {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
      canMarkRemitted: false,
    },
    compliance: {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
    },
    reports: {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
    },
  },
};

/**
 * Hook to check permissions for a specific module
 *
 * @param module - The module name (e.g., 'trucks', 'payroll', 'fuel')
 * @returns Module permissions object
 *
 * @example
 * ```tsx
 * const { canCreate, canDelete } = usePermissions('trucks');
 *
 * {canCreate && <Button>Add Truck</Button>}
 * {canDelete && <Button>Delete</Button>}
 * ```
 */
export const usePermissions = (module: string): ModulePermissions => {
  const { user } = useAuth();

  // Default to 'user' role if no user or invalid role
  const userRole: 'admin' | 'encoder' | 'user' =
    user?.role === 'admin'
      ? 'admin'
      : user?.role === 'user'
      ? 'encoder' // Treat 'user' role as encoder for now
      : 'user';

  // Return permissions for the module, or default view-only permissions
  return (
    rolePermissions[userRole][module] || {
      canCreate: false,
      canView: true,
      canUpdate: false,
      canDelete: false,
    }
  );
};

/**
 * Hook to check if user has admin role
 *
 * @returns boolean indicating if user is admin
 */
export const useIsAdmin = (): boolean => {
  const { user, isAdmin } = useAuth();
  return isAdmin || user?.role === 'admin';
};

/**
 * Hook to check if user has encoder role or higher
 *
 * @returns boolean indicating if user is encoder or admin
 */
export const useIsEncoder = (): boolean => {
  const { user, isAdmin } = useAuth();
  return isAdmin || user?.role === 'admin' || user?.role === 'user';
};
