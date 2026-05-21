import {
  isAuthorizedRole,
  Permission,
  ROLE_PERMISSIONS,
  UserRole,
} from "../constants/role-permission-constant"
import { NavigationItem } from "./navigation-config"

function hasPermission(userRole: UserRole, permissions: Permission[]): boolean {
  if (!userRole || !isAuthorizedRole(userRole)) return false
  const rolePermissions = ROLE_PERMISSIONS[userRole]
  if (!rolePermissions) return false
  return permissions.some((permission) => rolePermissions.includes(permission))
}

function getNavigationForRole(
  navigation: NavigationItem[]
): NavigationItem[] {
  // if (!role || !isAuthorizedRole(role)) {
  //   return []
  // }
  const userRole = role as UserRole
  return navigation.filter((item) => {
    if (item.roles && !item.roles.includes(userRole)) return false
    return !item.permissions || hasPermission(userRole, item.permissions)
  })
}

export { getNavigationForRole, hasPermission }
