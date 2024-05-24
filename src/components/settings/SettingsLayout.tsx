import { Outlet } from "react-router-dom"

export default function Layout() {
  return (
    <div className="h-full flex flex-row">
      <div className="h-full p-3 bg-black/20 rounded-r-xl">
        <p className="text-2xl">Settings</p>
      </div>
      <Outlet />
    </div>
  );
}
