import { useSidebarStore } from "@/stores/useSidebarStore";

function MobileSidebar() {
  const { isOpen, toggle } = useSidebarStore();
  return <div>MobileSidebar</div>;
}

export default MobileSidebar;
