import React from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { useAuth } from "../Context/AuthContext";

const DashboardLayout = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;
 // if (!user) return <p>Please log in to access the dashboard</p>;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen ">
        {/* Sidebar */}
        <AppSidebar user={user} />

        {/* Main content area */}
        <SidebarInset className="flex-1 flex flex-col height-screen overflow-hidden bg-black-50">
          {/* Header */}
          <SiteHeader user={user} />

          {/* Main dashboard content */}
          <main className="flex-1  bg-green-50 overflow-auto">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;