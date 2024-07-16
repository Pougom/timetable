import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AuthProvider from "./context/AuthProvider";
import DarkModeProvider from "./context/DarkModeProvider";
import MediaProvider from "./context/MediaProvider";
import MessageProvider from "./context/MessageProvider";
import ProtectedRoute from "./context/ProtectedRoute";
import SettingsProvider from "./context/SettingsProvider";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/Home";
import LoadingPage from "./pages/LoadingPage";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import NoPage from "./pages/NoPage";
import ResetPassword from "./pages/ResetPassword";
import Allgemein from "./pages/settings/Allgemein/Allgemein";
import Media from "./pages/settings/Media/Media";
import Layout from "./pages/settings/SettingsLayout";
import Users from "./pages/settings/Users/Users";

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
          <ProtectedRoute>
            <Logout />
          </ProtectedRoute>
        ),
      },
      {
        path: "reset-password",
        element: <ResetPassword />,
      },
      {
        path: "settings",
        element: (
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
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

export default function App() {
  return (
    <DarkModeProvider>
      <AuthProvider>
        <SettingsProvider>
          <MediaProvider>
            <MessageProvider>
              <RouterProvider router={router} fallbackElement={<LoadingPage />} />
            </MessageProvider>
          </MediaProvider>
        </SettingsProvider>
      </AuthProvider>
    </DarkModeProvider>
  );
}
