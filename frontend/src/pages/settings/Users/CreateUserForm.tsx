import { Box, Button, Grid, TextField } from "@mui/material";
import axios from "axios";
import { useState } from "react";
import { useMessage } from "../../../context/MessageProvider";
import { checkEmail, checkPassword, checkUsername } from "../../../utils/validation";

export default function CreateUserForm() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { showMessage } = useMessage();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const response = await axios.post("/api/user", {
        email,
        username,
        password,
      });

      showMessage(response.data.message, "success");
      setUsername("");
      setPassword("");
      setEmail("");
      window.location.reload();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error(error.response?.data.message || error.message);
        showMessage("Error creating user: " + error.response?.data.message || error.message, "error");
      } else {
        showMessage("Unknown Error at creating user.", "error");
        console.error("Unknown Error at creating user:", error);
      }
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
      <Grid container columnSpacing={3}>
        <Grid item xs={6}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email"
            name="email"
            autoComplete="email"
            helperText={email && checkEmail(email)}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />{" "}
        </Grid>
        <Grid item xs={6}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="username"
            label="Username"
            name="username"
            autoComplete="username"
            helperText={username && checkUsername(username)}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </Grid>
      </Grid>

      <TextField
        margin="normal"
        fullWidth
        name="password"
        label="Password"
        type="password"
        id="password"
        autoComplete="current-password"
        helperText={
          password
            ? checkPassword(password)
            : "Wenn das Feld leer ist, dann wird ein generiertes Passwort per Mail zugestellt"
        }
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 3, mb: 2 }}>
        Create
      </Button>
    </Box>
  );
}
