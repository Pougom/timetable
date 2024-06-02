import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AuthProvider from "./context/AuthProvider";
import DarkModeProvider from "./context/DarkModeProvider";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/Home";
import LoadingPage from "./pages/LoadingPage";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import NoPage from "./pages/NoPage";
import ResetPassword from "./pages/ResetPassword";
import Allgemein from "./pages/settings/Allgemein";
import Media from "./pages/settings/Media";
import Layout from "./pages/settings/SettingsLayout";
import Users from "./pages/settings/Users";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      errorElement: <ErrorPage resetErrorBoundary={() => (location.href = "/")} />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "login",
          Component: Login,
        },
        {
          path: "logout",
          element: (
            <AuthProvider>
              <Logout />
            </AuthProvider>
          ),
        },
        {
          path: "reset-password",
          element: <ResetPassword />,
        },
        {
          path: "settings",
          element: (
            <AuthProvider>
              <Layout />
            </AuthProvider>
          ),
          children: [
            {
              index: true,
              element: <Allgemein />,
            },
            {
              path: "users",
              element: <Users />,
            },
            {
              path: "media",
              element: <Media />,
            },
          ],
        },
        {
          path: "*",
          element: <NoPage />,
        },
      ],
    },
  ]);

  return (
    <DarkModeProvider>
      <RouterProvider router={router} fallbackElement={<LoadingPage />} />
    </DarkModeProvider>
  );
}
