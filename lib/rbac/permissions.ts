export const P = {
  DASHBOARD: "dashboard:view",

  LOGIN: "auth:login",

  USER_CREATE: "user:create",
  USER_VIEW: "user:view",
  USER_EDIT: "user:edit",
  USER_DELETE: "user:delete",

  USER_GROUP_VIEW: "user_group:view",
  USER_GROUP_CREATE: "user_group:create",
  USER_GROUP_EDIT: "user_group:edit",
  USER_GROUP_DELETE: "user_group:delete",
} as const;

export type Permission = (typeof P)[keyof typeof P];
