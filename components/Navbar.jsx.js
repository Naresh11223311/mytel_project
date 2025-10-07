import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
     
      <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-300 via-pink-500 to-purple-600 bg-clip-text text-transparent">
        MyTel Applications
      </h1>

      
      <div className="flex items-center">
        <Link
          to="/"
          className="text-lg mx-4 hover:text-yellow-200 hover:underline transition"
        >
          Home
        </Link>
        <Link
          to="/recharge"
          className="text-lg mx-4 hover:text-yellow-200 hover:underline transition"
        >
          Recharge
        </Link>
        <Link
          to="/convert"
          className="text-lg mx-4 hover:text-yellow-200 hover:underline transition"
        >
          Convert Plan
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
