import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { FaUsers, FaUserGraduate, FaChalkboardTeacher, FaChartBar, FaCog, FaBook, FaTasks, FaCalendarAlt, FaBell, FaFileAlt, FaComments, FaChevronDown, FaBars } from "react-icons/fa";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { NavUser } from "@/components/nav-user";

// Import your links
import { adminLinks, teacherLinks, studentLinks } from "../../utils/Links";

// Helper to get links by role
const getLinksByRole = (role) => {
  switch (role) {
    case "admin":
      return adminLinks;
    case "teacher":
      return teacherLinks;
    case "student":
      return studentLinks;
    default:
      return [];
  }
};

export function AppSidebar({ user, ...props }) {
  const links = getLinksByRole(user?.role);
  const { open } = useSidebar();
  const {setOpen} = useSidebar();
  
  React.useEffect(() => { 
    // Ensure sidebar is always open on desktop
    setOpen(true);
  }, [setOpen]);
  

  // Render links with dropdown menus if they have children
  const renderLinks = (links) => {
    return links.map((link) => {
      if (link.children && link.children.length > 0) {
        return (
          <SidebarMenuItem key={link.name}>
            <Collapsible open={open}>
              <SidebarMenuButton asChild>
                <CollapsibleTrigger className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-3 px-4 py-2 rounded hover:bg-muted transition-colors">
                    <span className="text-lg">{link.icon}</span>
                    {open && <span>{link.name}</span>}
                  </div>
                  {open && <FaChevronDown />}
                </CollapsibleTrigger>
              </SidebarMenuButton>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {link.children.map((child) => (
                    <SidebarMenuSubItem key={child.name}>
                      <SidebarMenuSubButton asChild>
                        <a href={child.path}>
                          {child.icon && <child.icon />}
                          <span>{child.name}</span>
                        </a>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenuItem>
        );
      } else {
        return (
          <SidebarMenuItem key={link.name}>
            <SidebarMenuButton asChild>
              <a href={link.path} className="flex items-center gap-3 px-4 py-2 rounded hover:bg-muted transition-colors">
                <span className="text-lg">{link.icon}</span>
                {open && <span>{link.name}</span>}
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      }
    });
  };

  return (
   
   
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:!p-1.5">
              <a href="#">
                <FaChartBar className="!size-5" />
                {open && <span className="text-base font-semibold ml-2 capitalize">{user?.role || "Dashboard"}</span>}
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <nav className="flex flex-col gap-1 mt-4">
          {renderLinks(links)}
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  );
}
