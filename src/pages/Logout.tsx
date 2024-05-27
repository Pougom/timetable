import LogoutButton from "../components/button/LogoutButton";

export default function Logout() {
  return (
    <div className="h-full bg-gray-50 flex justify-center items-center">
      <div className="p-5">
        <h1 className="text-center mb-3">Log Out</h1>
        <div className="flex justify-center">
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
