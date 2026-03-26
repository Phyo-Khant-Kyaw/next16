interface SideBarItem {
  name: string;
  path: string;
  icon: string;
}

const commonSideBarItems: SideBarItem[] = [
  { name: "Dashboard", path: "/dashboard", icon: "Icon" },
  { name: "Calendar", path: "/calendar", icon: "Icon" },
];

const superAdminSideBarItems: SideBarItem[] = [
  { name: "User Management", path: "/user-management", icon: "Icon" },
  { name: "Settings", path: "/settings", icon: "Icon" },
];

const adminSideBarItems: SideBarItem[] = [
  { name: "Project Management", path: "/project-management", icon: "Icon" },
  { name: "Reports", path: "/reports", icon: "Icon" },
];

const userSideBarItems: SideBarItem[] = [
  { name: "My Profile", path: "/my-profile", icon: "Icon" },
  { name: "My Tasks", path: "/my-tasks", icon: "Icon" },
];

export const getSideBarItems = (role: string): SideBarItem[] => {
  switch (role) {
    case "super-admin":
      return [...commonSideBarItems, ...superAdminSideBarItems];
    case "admin":
      return [...commonSideBarItems, ...adminSideBarItems];
    case "user":
      return [...commonSideBarItems, ...userSideBarItems];
    default:
      return commonSideBarItems;
  }
};
