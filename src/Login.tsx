import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { checkAuth } from "./AuthProvider";

export default function Login() {
  const [idString, setIdString] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    // Already logged in
    const isLoggedIn = async () => {
      const authStatus = await checkAuth();
      if (authStatus) {
        alert("Already logged in!");
        navigate("/");
      }
    };

    isLoggedIn();
  }, [navigate]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const response = await axios.post("/api/login", { idString, password });

      if (response.status === 200) {
        navigate("/user");
      } else {
        setError("Login failed: " + response.data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      setError(error.response?.data?.message || "Login error!");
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
                htmlFor=""
                className="text-sm font-bold text-gray-600 block"
              >
                Username or Email:
              </label>
              <input
                type="text"
                className="w-full p-2 border border-gray-300 rounded mt-1"
                value={idString}
                onChange={(event) => {
                  setIdString(event.target.value);
                }}
              />
            </div>
            <div className="my-3">
              <label
                htmlFor=""
                className="text-sm font-bold text-gray-600 block"
              >
                Password:
              </label>
              <input
                type="Password"
                className="w-full p-2 border border-gray-300 rounded mt-1"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                }}
              />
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
