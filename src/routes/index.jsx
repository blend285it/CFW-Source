import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { useAuth } from "../lib/hooks/useAuth";
import { ProtectedRoute } from "./ProtectedRoute";

import Dashboard from "../pages/Dashboard";
import NotFound404 from "../pages/NotFound404";
import AlarmLog from "../pages/AlarmLog";
import Devices from "../pages/Devices";
import Users from "../pages/Users";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import Settings from "../pages/Settings";
import DeviceComponent from "../pages/DeviceComponent";
import Reports from "../pages/Reports";

const Routes = () => {
  const { token } = useAuth();

  const routesForPublic = [
    // {
    //     path: "/*",
    //     errorElement: <NotFound404 />,
    // }
  ];

  const routesForAuthenticatedOnly = [
    {
      path: "/",
      element: <ProtectedRoute />,
      errorElement: <NotFound404 />,
      children: [
        {
          path: "",
          element: <Dashboard token={token} />,
        },
        {
          path: "/stored",
          element: <Devices token={token} />,
        },
        {
          path: "/device/:mac",
          element: <DeviceComponent token={token} />,
        },
        {
          path: "/alarm_log",
          element: <AlarmLog token={token} />,
        },
        {
          path: "/reports",
          element: <Reports token={token} />,
        },
        // {
        //     path: "/users",
        //     element: <Users token={token}/>,
        // },
        // {
        //     path: "/settings",
        //     element: <Settings token={token}/>,
        // },
        {
          path: "/logout",
          element: <Logout />,
        },
        {
          path: "*",
          element: <NotFound404 />,
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },
  ];

  const routesForNotAuthenticatedOnly = [
    {
      path: "/login",
      element: <Login />,
    },
  ];

  const router = createBrowserRouter([
    ...routesForPublic,
    ...(!token ? routesForNotAuthenticatedOnly : []),
    ...routesForAuthenticatedOnly,
  ]);

  return <RouterProvider router={router} />;
};

export default Routes;
