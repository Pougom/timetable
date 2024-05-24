import LogoutButton from "./LogoutButton";

export default function Logout() {
  // TODO: Check if not logged in

  return (
    <div className="h-full bg-gray-50 flex justify-center items-center">
      <div>
        <h1 id="text-h1" className="text-center mb-3">
          Log Out
        </h1>
        <div className="max-w-md">
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
