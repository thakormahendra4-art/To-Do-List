import React from "react";
import HomePage from "../pages/HomePage";
import CollectionPage from "../pages/CollectionPage";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from "../layout/MainLayout";
 import { ToastContainer} from 'react-toastify';

const AppRoute = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "collection",
          element: <CollectionPage />,
        },
      ],
    },
  ]);
<ToastContainer />
  return <RouterProvider router={router} />;
};

export default AppRoute;
