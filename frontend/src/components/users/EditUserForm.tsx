import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import User from "../../models/User";
import { checkEmail, checkPassword, checkUsername } from "../../utils/validation";
import DeleteUserButton from "./DeleteUserButton";

export default function EditUserForm({ user }: { user: User }) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    setEmail(user.email);
    setUsername(user.username);
    setPassword("");
    setIsAdmin(user.isadmin);
  }, [user]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEditMode(false);

    try {
      const data = {
        email: email !== user?.email ? email : undefined,
        username: username !== user?.username ? username : undefined,
        password: password || undefined,
        isadmin: isAdmin != user.isadmin ? isAdmin : undefined,
      };
      if (!data.email && !data.username && !data.password && data.isadmin === undefined) {
        return;
      }

      const response = await axios.patch(`/api/users/${user?.id}`, data);

      setIsError(false);
      setMessage(response.data.message);
    } catch (error) {
      setIsError(true);
      if (axios.isAxiosError(error)) {
        setMessage("Error updating data: " + (error.response?.data.message || error.message));
      } else {
        setMessage("Error updating data.");
      }
    }
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (message !== "") {
      interval = setInterval(() => {
        setMessage("");
        console.debug("Message cleared");
      }, 5000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [message]);

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: "flex" }}>
          <Typography variant="h6" gutterBottom>
            {user.username} {isAdmin && " (Admin)"}
          </Typography>
          <Button
            type="button"
            sx={{ marginLeft: "auto" }}
            onClick={(e) => {
              e.preventDefault();
              setEditMode(!editMode);
            }}
            variant="contained"
            color="primary"
            hidden={editMode}
          >
            {editMode ? "hide" : "edit"}
          </Button>
        </Box>

        <Box hidden={!editMode} component="form" onSubmit={handleSubmit} noValidate>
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

          <FormControlLabel
            control={<Checkbox checked={isAdmin} onChange={() => setIsAdmin(!isAdmin)} />}
            label="Admin"
          />
          <CardActions>
            <Button type="submit" variant="contained" color="primary">
              Save
            </Button>

            <DeleteUserButton disabled={!editMode} userId={user.id} />
          </CardActions>
        </Box>
        {message && <Alert severity={isError ? "error" : "success"}>{message}</Alert>}
      </CardContent>
    </Card>
  );
}
