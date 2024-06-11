import { Divider, Grid } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import CreateUserForm from "../../components/users/CreateUserForm";
import EditOwnUserForm from "../../components/users/EditOwnUserForm";
import EditUserForm from "../../components/users/EditUserForm";
import { useAuth } from "../../context/AuthProvider";
import User from "../../models/User";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);

  const { user } = useAuth();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("/api/users");

        const users = response.data as User[];
        // sort users by isadmin and than by name
        users.sort((a, b) => {
          if (a.isadmin && !b.isadmin) {
            return -1;
          } else if (!a.isadmin && b.isadmin) {
            return 1;
          } else {
            return a.username.localeCompare(b.username);
          }
        });

        setUsers(users);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);
  return (
    <div className="mx-auto max-w-3xl">
      <h1>Users</h1>

      <div className="space-y-10">
        <Divider />

        {!user?.isadmin ? (
          <>
            <div className="space-y-5">
              <h2>Update Own Data</h2>
              <EditOwnUserForm />
            </div>

            <Divider />
          </>
        ) : (
          <>
            <div className="space-y-5">
              <h2>Create User</h2>
              <CreateUserForm />
            </div>
            <Divider />
            <div className="space-y-5">
              <h2>All Users</h2>
              <Grid container spacing={2}>
                {users.map((u) => (
                  <Grid item xs={12} sm={6} key={u.id}>
                    <EditUserForm user={u} />
                  </Grid>
                ))}
              </Grid>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
