import { useAuthContext } from "../../context/AuthContext";

export default function Settings() {
  const { user, logoutUser } = useAuthContext();

  return (
    <div className="max-w-2xl space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500">Account and app preferences.</p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="font-semibold mb-4">Profile</h2>
        <div className="space-y-2 text-sm">
          <p><span className="text-gray-500">Name:</span> {user?.username || "-"}</p>
          <p><span className="text-gray-500">Email:</span> {user?.email || "-"}</p>
          <p><span className="text-gray-500">Gender:</span> {user?.gender || "-"}</p>
          <p><span className="text-gray-500">Age:</span> {user?.age || "-"}</p>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="font-semibold mb-2">Session</h2>
        <p className="text-sm text-gray-500 mb-4">Logout clears your local session.</p>
        <button
          type="button"
          onClick={logoutUser}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
