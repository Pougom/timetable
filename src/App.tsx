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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/Login" element={<Login />} />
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
        </Route>
        <Route path="*" element={<NoPage />} />
      </Routes>
    </BrowserRouter>
  );
}
