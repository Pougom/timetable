import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function ResetPassword() {
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [isErrorMessage, setIsErrorMessage] = useState<boolean>(false);

  async function handleResetPassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const res = await axios.post("/api/reset-password", { email });

      if (res.status === 200) {
        setMessage("Password reset email sent.");
        setIsErrorMessage(false);
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setMessage(err.response?.data.message);
      } else {
        setMessage("Error resetting password.");
      }
      setIsErrorMessage(true);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto">
        <div className="w-full flex flex-col mb-5">
          <h1 id="text-h1" className="mb-4">
            Reset Password
          </h1>
          <p className="text-sm mb-2">
            Enter your email to reset your password
          </p>
        </div>
        <div className="max-w-md w-full mx-auto mt-4 bg-white p-8 border border-gray-300 rounded">
          <form onSubmit={handleResetPassword}>
            <div>
              <label
                htmlFor="email"
                className="text-sm font-bold text-gray-600 block"
              >
                Email:
              </label>
              <input
                id="email"
                type="email"
                className="w-full p-2 border border-gray-300 rounded mt-1"
                value={email}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setEmail(event.target.value);
                }}
              />
            </div>
            <div className="mt-3 text-sm underline">
              <Link to="/login">Back to Login</Link>
            </div>
            <div className="my-3">
              <button id="button-submit" className="w-full">
                Reset Password
              </button>
            </div>
          </form>

          {message && (
            <div
              className={"text-sm mt-2" + (isErrorMessage && " text-red-500")}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
