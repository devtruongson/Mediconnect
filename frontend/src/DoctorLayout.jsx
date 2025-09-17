import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const DoctorLayout = () => {
  // Check authentication like recover/duyen does
  const storedUser = localStorage.getItem('MediUser');
  
  if (!storedUser) {
    return <div>Please login to access this page</div>;
  }

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, marginLeft: "220px" }}>
        <Outlet />
      </div>
    </div>
  );
};

export default DoctorLayout;
