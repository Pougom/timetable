import { Alert, Box, Button, Grid, TextField } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthProvider";
import { checkEmail, checkPassword, checkUsername } from "../../utils/validation";

export default function UpdateOwnData() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const { user } = useAuth();
  useEffect(() => {
    if (user) {
      setEmail(user.email);
      setUsername(user.username);
    }
  }, [user]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const response = await axios.patch(`/api/users/${user?.id}`, {
        email: email !== user?.email ? email : undefined,
        username: username !== user?.username ? username : undefined,
        password: password || undefined,
      });
      setMessage(response.data.message);
    } catch (error) {
      setMessage("Error updating data");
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
          />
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
        helperText={password && checkPassword(password)}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 3, mb: 2 }}>
        Update
      </Button>
      {message && <Alert severity={message === "Error updating data" ? "error" : "success"}>{message}</Alert>}
    </Box>
  );
}
