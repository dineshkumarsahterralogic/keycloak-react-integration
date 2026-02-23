import { Link } from "react-router-dom";
const Navbar = () => {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <h1 className="text-xl font-bold">MyApp</h1>
        <div className="flex gap-6">
          <Link
            to="/"
            className="hover:text-yellow-400 transition"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="hover:text-yellow-400 transition"
          >
            About
          </Link>
        </div>

      </div>
    </nav>

    );
}

export default Navbar