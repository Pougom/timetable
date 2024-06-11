import { Divider } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CreateUserForm from "../../components/users/CreateUserForm";
import DeleteUserButton from "../../components/users/DeleteUserButton";
import EditOwnUserForm from "../../components/users/EditOwnUserForm";
import PromoteUser from "../../components/users/PromoteUserButton";
import User from "../../models/User";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("/api/users");
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mx-auto text-2xl">Users</h1>

      <div className="space-y-10">
        <Divider />
        <div className="space-y-5">
          <h2>Update Own Data</h2>
          <EditOwnUserForm />
        </div>

        <Divider />
        <div className="space-y-5">
          <h2>Create User</h2>
          <CreateUserForm />
        </div>
      </div>

      <Divider />
      <div>
        <h1>All Users</h1>
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.username} - {user.email} - {user.isadmin}
              <Link to={`/settings/edit-user/${user.id}`}>Edit</Link>
              <PromoteUser userId={user.id} />
              <DeleteUserButton userId={user.id} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
