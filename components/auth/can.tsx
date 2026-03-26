import { Permission } from "@/lib/rbac/permissions";
import { can } from "@/lib/rbac/rbac";
import { ReactNode } from "react";

export function Can({
  permission,
  children,
}: {
  permission: Permission;
  children: ReactNode;
}) {
  if (!can(permission)) return null;
  return <>{children}</>;
}
