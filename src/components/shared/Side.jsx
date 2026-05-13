import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  DASHBOARD_SIDEBAR_ADMIN_BTM,
  DASHBOARD_SIDEBAR_USER_BTM,
  DASHBOARD_SIDEBAR_UP,
  DASHBOARD_SIDEBAR_ANALYSIS,
} from "../../lib/constants";
import { jwtDecode } from "jwt-decode";
function Side() {
  const [role, setRole] = useState("User");

  useEffect(() => {
    let session = localStorage.getItem("session");
    let user = jwtDecode(session);

    if (user.level === "Administrator") {
      setRole("Administrator");
    } else {
      setRole("User");
    }
  }, []);

  return (
    <aside className="hidden md:flex flex-col left-0 top-16 w-72 h-full bg-white overflow-hidden">
      <div className="flex flex-col h-full justify-start py-2 gap-y-2">
        <div className="text-gray-800 flex flex-col w-full grow">
          <p className="px-6 pt-2 font-bold">Devices</p>
          <div className="flex flex-col">
            {DASHBOARD_SIDEBAR_UP.map((data) => {
              return <SideBarComponent key={data.key} data={data} />;
            })}
          </div>
          <p className="px-6 pt-2 font-bold">Analysis</p>
          <div>
            {DASHBOARD_SIDEBAR_ANALYSIS.map((data) => {
              return <SideBarComponent key={data.key} data={data} />;
            })}
          </div>
          <p className="px-6 pt-2 font-bold">Settings</p>
          <div className="flex flex-col">
            {(role === "Administrator"
              ? DASHBOARD_SIDEBAR_ADMIN_BTM
              : DASHBOARD_SIDEBAR_USER_BTM
            ).map((data) => {
              return <SideBarComponent key={data.key} data={data} />;
            })}
          </div>
          <p className="px-6 pt-2 font-bold">Colors Border Analysis</p>
          <div className="px-6 pt-2 border-2 rounded-md shadow-lg pb-2 mt-4 m-4">
            <div className="border-l-8 border-2 rounded-md mt-2 border-red-400 text-center text-red-400">
              <p>New Alarm</p>
            </div>
            <div className="border-l-8 border-2 rounded-md mt-2 border-blue-400 text-center text-blue-400">
              <p>Acknowledge</p>
            </div>
            <div className="border-l-8 border-2 rounded-md mt-2 border-green-400 text-center text-green-400">
              <p>Normal</p>
            </div>
            <div className="border-l-8 border-2 rounded-md mt-2 border-yellow-200 text-center text-yellow-500">
              <p>เฝ้าระวัง</p>
            </div>
            <div className="border-l-8 border-2 rounded-md mt-2 border-gray-400 text-center text-gray-400">
              <p>Offline</p>
            </div>
            <div className="border-l-8 border-2 rounded-md mt-2 border-[#FF9933] text-center text-[#FF9933] p-2">
              <p>Acknowledge แต่ยังไม่ได้รับการแก้ไข</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function SideBarComponent({ data }) {
  return (
    <Link
      to={data.path}
      className="flex hover:bg-gray-700 hover:text-white rounded-md px-6 py-2 gap-x-3 text-base font-medium"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-6 h-6"
      >
        {data.icon.map((data, index) => {
          return (
            <path
              key={index}
              strokeLinecap="round"
              strokeLinejoin="round"
              d={data}
            />
          );
        })}
      </svg>
      <p className="flex">{data.label}</p>
    </Link>
  );
}

export default Side;
