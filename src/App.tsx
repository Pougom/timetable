import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import NoPage from "./NoPage";
import Login from "./Login";
import Logout from "./Logout";
import UserPage from "./UserPage";
import AuthProvider from "./AuthProvider";
import ResetPassword from "./components/ResetPassword";
import Layout from "./components/settings/SettingsLayout";
import Allgemein from "./components/settings/Allgemein";
import Users from "./components/settings/Users";

export default function App() {
  return (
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
        <Route
          path="user"
          element={
            <AuthProvider>
              <UserPage />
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
        </Route>
        <Route path="*" element={<NoPage />} />
      </Routes>
    </BrowserRouter>
  );
}
