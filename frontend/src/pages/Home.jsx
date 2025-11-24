import { Link } from "react-router-dom";

export default function Home({ user, error }) {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white shadow-md rounded-lg p-6">
        {error && <p className="text-red-500">{error}</p>}

        {user ? (
          <div className="bg-white p-6 w-full max-w-lg mx-auto">
            <h1 className="text-2xl font-bold mb-4 text-gray-800">
              Welcome back, {user.name}!
            </h1>
            <p className="text-gray-600">Email: {user.email}</p>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-4 text-center">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Pleas log in or register.
            </h2>
            <div className="flex flex-col space-y-4 w-full max-w-xs">
              <Link
                to="/login"
                className="w-full text-white bg-blue-500 p-3 rounded-md hover:bg-blue-600 font-medium"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="w-full text-gray-800 bg-gray-300 p-3 rounded-md hover:bg-gray-600 hover:text-white font-medium"
              >
                Register
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
