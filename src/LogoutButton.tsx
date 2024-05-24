import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const navigate = useNavigate();

  return (
    <button
      id="button-submit"
      className="w-full"
      onClick={() => {
        localStorage.clear();
        sessionStorage.clear();
        alert("Logged out!");
        navigate("/login");
      }}
    >
      Logout
    </button>
  );
}
