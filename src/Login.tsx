import axios, { AxiosResponse } from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { checkAuth } from "./utils/auth";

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
        navigate("/user");
      } else {
        setError("Login failed: " + response.data.message);
      }
    } catch (err) {
      console.error(err);
      if (axios.isAxiosError(err)) {
        setError("Login failed: " + err.response?.data.message);
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto">
        <div className="w-full flex flex-col mb-5">
          <h1 id="text-h1" className="mb-4">
            Login
          </h1>
          <p className="text-sm mb-2">
            Welcome Back! Please enter your details
          </p>
        </div>
        <div className="max-w-md w-full mx-auto mt-4 bg-white p-8 border border-gray-300 rounded">
          <form onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="username"
                className="text-sm font-bold text-gray-600 block"
              >
                Username or Email:
              </label>
              <input
                id="username"
                type="text"
                className="w-full p-2 border border-gray-300 rounded mt-1"
                value={idString}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setIdString(event.target.value);
                }}
              />
            </div>
            <div className="my-3">
              <label
                htmlFor="password"
                className="text-sm font-bold text-gray-600 block"
              >
                Password:
              </label>
              <input
                id="password"
                type="password"
                className="w-full p-2 border border-gray-300 rounded mt-1"
                value={password}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setPassword(event.target.value);
                }}
              />
            </div>
            <div className="mb-3 text-sm underline">
              <Link to="/reset-password">Reset Password</Link>
            </div>
            <div>
              <button id="button-submit" className="w-full">
                Submit
              </button>
            </div>
            <input type="submit" value="login" className="w-10 h-1" />
          </form>

          {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
        </div>
      </div>
    </div>
  );
}
