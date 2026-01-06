import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../index"; // import from index.js

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  

  const { isAuthenticated } = useSelector((state) => state.auth);



  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="bg-gray-800 py-4 mb-8">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex gap-8 items-center">
          <h2 className="text-white m-0">My Store</h2>

          <div className="flex gap-6">
            <NavLink to="/home" className={({isActive}) => `text-white ${isActive ? 'font-bold underline' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/clothes" className={({isActive}) => `text-white ${isActive ? 'font-bold underline' : ''}`}>
              Clothes
            </NavLink>
            <NavLink to="/grocery" className={({isActive}) => `text-white ${isActive ? 'font-bold underline' : ''}`}>
              Grocery
            </NavLink>
            <NavLink to="/bakery" className={({isActive}) => `text-white ${isActive ? 'font-bold underline' : ''}`}>
              Bakery
            </NavLink>
            <NavLink to="/electronics" className={({isActive}) => `text-white ${isActive ? 'font-bold underline' : ''}`}>
              Electronics
            </NavLink>
            <NavLink to="/books" className={({isActive}) => `text-white ${isActive ? 'font-bold underline' : ''}`}>
              Books
            </NavLink>
          </div>
        </div>

        {isAuthenticated && (
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
