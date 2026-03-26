import { useAuthStore } from "@/stores/useAuthStore";
import { Permission } from "./permissions";

export const can = (permission: Permission) => {
  const { user } = useAuthStore();
  return user?.permissions.includes(permission);
};
