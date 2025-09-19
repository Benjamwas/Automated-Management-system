import React from "react";
import DashboardLayout from "../Components/DashboardLayout";
import { SectionCards } from "@/components/section-cards";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";


const AdminDashboard = () => {
  const data = []; // Replace with actual data
  const columns = [
    { header: "ID", accessorKey: "id" },
    { header: "Name", accessorKey: "name" },
    { header: "Email", accessorKey: "email" },
    { header: "Role", accessorKey: "role" },
    { header: "Status", accessorKey: "status" },
  ];  

  return (
    <DashboardLayout >
      <h1 className="text-2xl font-bold text-black underline mb-4">Admin Dashboard</h1>
      {/* Overview cards */}
     
      <SectionCards />
      
      
      {/* Analytics chart */}
      <div className="my-6">
        <ChartAreaInteractive />
      </div>
      {/* Data table (optional, for recent activity or stats) */}
        <DataTable  data= {data} columns={columns}/>
    </DashboardLayout>
  );
};

export default AdminDashboard;