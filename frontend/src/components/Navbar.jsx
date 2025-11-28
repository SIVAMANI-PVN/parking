import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm mb-6">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
        <h1 className="text-xl font-semibold text-indigo-600">
          Parking Slot Manager
        </h1>
        <div className="flex items-center gap-4">
          {user && (
            <div className="text-sm text-slate-600">
              Signed in as <span className="font-semibold">{user.name}</span>
            </div>
          )}
          <button
            onClick={logout}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

