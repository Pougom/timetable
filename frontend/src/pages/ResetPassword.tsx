import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";

import { Button, Link as MuiLink, TextField } from "@mui/material";
import { useMessage } from "../context/MessageProvider";

export default function ResetPassword() {
  const [email, setEmail] = useState<string>("");

  const { showMessage } = useMessage();

  async function handleResetPassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const res = await axios.post("/api/reset-password", { email });

      if (res.status === 200) {
        showMessage("Password reset email sent.", "success");
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        showMessage("Error resetting password: " + err.response?.data.message, "error");
      } else {
        showMessage("Error resetting password.", "error");
      }
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-center">
      <div className="mx-auto w-full max-w-md p-5">
        <div className="mb-5 flex w-full flex-col">
          <h1 className="mb-1">Reset Password</h1>
          <p className="mb-2 text-sm">Enter your email to reset your password</p>
        </div>
        <div className="mx-auto mt-4 w-full max-w-md rounded-xl border border-gray-300 bg-white p-8 dark:bg-black/90">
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
        </div>
      </div>
    </div>
  );
}
