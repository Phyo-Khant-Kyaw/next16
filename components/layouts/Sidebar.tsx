"use client";

import React, { useState } from "react";
import MobileSidebar from "./MobileSidebar";
import { useAuthStore } from "@/stores/useAuthStore";

function Sidebar() {
  const [isMobile, setIsMobile] = useState(false);
  const { user, permissions } = useAuthStore();

  return <>{isMobile ? <MobileSidebar /> : <div>Sidebar</div>}</>;
}

export default Sidebar;
