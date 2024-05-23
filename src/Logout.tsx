export default function Logout() {
  return (
    <div>
      <h1>You are already logged in</h1>
      <button
        onClick={() => {
          localStorage.clear();
          sessionStorage.clear();
          alert("You have been logged out");
          window.location.reload();
        }}
      >
        Logout
      </button>
    </div>
  );
}
