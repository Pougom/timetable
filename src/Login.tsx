import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    // Already logged in
    if (localStorage.getItem("token") || sessionStorage.getItem("token")) {
      // TODO: Redirect to logout
      return navigate("/logout");
    }
  }, [navigate]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    axios
      .post("/api/login", { username, password, rememberMe })
      .then((response) => {
        if (rememberMe) {
          localStorage.setItem("token", response.data.token);
        } else {
          sessionStorage.setItem("token", response.data.token);
        }
      })
      .catch((error) => {
        console.error(error);
      });

    alert("Daten: " + username + " " + password + " " + rememberMe);
    console.log(rememberMe);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto">
        <div className="w-full flex flex-col mb-5">
          <h3 className="text-2xl font-semibold mb-4">Login</h3>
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
                Username:
              </label>
              <input
                type="text"
                className="w-full p-2 border border-gray-300 rounded mt-1"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                }}
              />
            </div>
            <div>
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
            <div className="flex items-center justify-between my-3">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-blue-300 rounded"
                  checked={rememberMe}
                  onChange={(event) => {
                    setRememberMe(event.target.checked);
                  }}
                />
                <label htmlFor="" className="ml-2 text-sm text-gray-600">
                  Remember me
                </label>
              </div>
            </div>
            <div>
              <button className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-md text-white text-sm">
                Submit
              </button>
            </div>
            <input type="submit" value="login" className="w-10 h-1" />
          </form>
        </div>
      </div>
    </div>
  );
}
