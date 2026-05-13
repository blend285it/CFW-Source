import React from "react";
import { Outlet } from "react-router-dom";
import Nav from "./Nav";
import Side from "./Side";

function Layout() {
  return (
    <div className="flex flex-col h-screen w-screen bg-slate-100">
      <Nav />
      <div className="flex grow overflow-hidden">
        <Side />
        <div className="flex w-full h-full bg-red p-6 gap-x-4 overflow-auto">
          <div className="flex flex-col grow gap-y-4">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Layout;
