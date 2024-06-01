import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";

import Home from "./pages/Home";
import NoPage from "./pages/NoPage";
import ErrorPage from "./pages/ErrorPage";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import AuthProvider from "./context/AuthProvider";
import ResetPassword from "./pages/ResetPassword";
import Layout from "./pages/settings/SettingsLayout";
import Allgemein from "./pages/settings/Allgemein";
import Users from "./pages/settings/Users";
import Media from "./pages/settings/Media";
import DarkModeProvider from "./context/DarkModeProvider";

export default function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorPage} onReset={() => (location.href = "/")}>
      <DarkModeProvider>
        <BrowserRouter>
          <Routes>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route
              path="logout"
              element={
                <AuthProvider>
                  <Logout />
                </AuthProvider>
              }
            />
            <Route path="reset-password" element={<ResetPassword />} />
            <Route
              path="settings"
              element={
                <AuthProvider>
                  <Layout />
                </AuthProvider>
              }
            >
              <Route index element={<Allgemein />} />
              <Route path="users" element={<Users />} />
              <Route path="media" element={<Media />} />
            </Route>
            <Route path="*" element={<NoPage />} />
          </Routes>
        </BrowserRouter>
      </DarkModeProvider>
    </ErrorBoundary>
  );
}
