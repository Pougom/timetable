import axios, { AxiosResponse } from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button, Link as MuiLink, TextField } from "@mui/material";

import PasswordInput from "../components/input/PasswordInput";
import { useAuth } from "../context/AuthProvider";
import { useMessage } from "../context/MessageProvider";

// Define the type for the login response
interface LoginResponse {
  message: string;
}

export default function Login() {
  // Define the types for the state variables
  const [idString, setIdString] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const navigate = useNavigate();
  const { isAuthenticated, refreshAuthStatus } = useAuth();
  const { showMessage } = useMessage();

  useEffect(() => {
    if (isAuthenticated) navigate("/settings");
  }, [navigate, isAuthenticated]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    try {
      const response: AxiosResponse<LoginResponse> = await axios.post("/api/login", {
        idString,
        password,
      });

      if (response.status === 200) {
        await refreshAuthStatus();
        navigate("/settings");
        showMessage(response.data.message, "success");
      } else {
        showMessage("Login failed: " + response.data.message, "error");
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        showMessage("Login failed: " + err.response?.data.message, "error");
      } else {
        showMessage("Login failed.", "error");
        console.error(err);
      }
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-center">
      <div className="mx-auto w-full max-w-md p-5">
        <div className="mb-5 flex w-full flex-col">
          <h1 className="mb-1">Login</h1>
          <p className="mb-2 text-sm">Welcome Back! Please enter your details</p>
        </div>
        <div className="mx-auto mt-4 w-full max-w-md rounded-xl border border-gray-300 bg-white p-8 dark:bg-black/90">
          <form onSubmit={handleSubmit} className="space-y-4">
            <TextField
              id="standard-basic"
              variant="standard"
              label="Username or Email"
              fullWidth
              value={idString}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setIdString(event.target.value);
              }}
            />
            <PasswordInput
              value={password}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setPassword(event.target.value);
              }}
            />
            <Button type="submit" variant="contained" className="w-full">
              Submit
            </Button>

            <div>
              <MuiLink component={Link} to="/reset-password">
                Reset Password
              </MuiLink>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
