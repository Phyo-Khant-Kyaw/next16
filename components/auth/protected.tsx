import { Permission } from "@/lib/rbac/permissions";
import { can } from "@/lib/rbac/rbac";
import { notFound } from "next/navigation";

export function Protected({
  permission,
  children,
}: {
  permission: Permission;
  children: React.ReactNode;
}) {
  if (!can(permission)) notFound();
  return <>{children}</>;
}
