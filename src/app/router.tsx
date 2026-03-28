import { createBrowserRouter, Navigate } from "react-router-dom";
import AppLayout from "../layouts/AppLayout/AppLayout";

import HomePage from "../pages/Home/HomePage";
import NanniesPage from "../pages/Nannies/NanniesPage";
import FavoritesPage from "../pages/Favorites/FavoritesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "nannies", element: <NanniesPage /> },
      { path: "favorites", element: <FavoritesPage /> },

      // fallback for unknown routes
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
