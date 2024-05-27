import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";
import MuiLink from "@mui/material/Link";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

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
    <div className="min-h-screen flex flex-col justify-center">
      <div className="p-5 max-w-md w-full mx-auto">
        <div className="w-full flex flex-col mb-5">
          <h1 className="mb-1">Reset Password</h1>
          <p className="text-sm mb-2">
            Enter your email to reset your password
          </p>
        </div>
        <div className="max-w-md w-full mx-auto mt-4 bg-white dark:bg-black/90 p-8 border border-gray-300 rounded-xl">
          <form onSubmit={handleResetPassword}>
            <TextField
              id="standard-basic"
              variant="standard"
              label="email"
              fullWidth
              value={email}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setEmail(event.target.value);
              }}
            />
            <div className="my-3">
              <Button type="submit" variant="contained" className="w-full">
                Reset Password
              </Button>
            </div>

            <MuiLink component={Link} to="/login">
              Back to Login
            </MuiLink>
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
