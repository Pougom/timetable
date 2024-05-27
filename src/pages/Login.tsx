import axios, { AxiosResponse } from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import PasswordInput from "../components/input/PasswordInput";

import { checkAuth } from "../services/auth";

// Define the type for the login response
interface LoginResponse {
  message: string;
}

export default function Login() {
  // Define the types for the state variables
  const [idString, setIdString] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");

  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = async () => {
      const authStatus: boolean = await checkAuth();
      if (authStatus) {
        navigate("/");
      }
    };

    isLoggedIn();
  }, [navigate]);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();

    try {
      const response: AxiosResponse<LoginResponse> = await axios.post(
        "/api/login",
        { idString, password }
      );

      if (response.status === 200) {
        navigate("/settings");
      } else {
        setError("Login failed: " + response.data.message);
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError("Login failed: " + err.response?.data.message);
      } else {
        setError("Login failed.");
        console.error(err);
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center">
      <div className="p-5 max-w-md w-full mx-auto">
        <div className="w-full flex flex-col mb-5">
          <h1 className="mb-1">Login</h1>
          <p className="text-sm mb-2">
            Welcome Back! Please enter your details
          </p>
        </div>
        <div className="max-w-md w-full mx-auto mt-4 bg-white p-8 border border-gray-300 rounded-xl">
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
              <Link className="text-sm underline" to="/reset-password">
                Reset Password
              </Link>
            </div>
          </form>

          {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
        </div>
      </div>
    </div>
  );
}
