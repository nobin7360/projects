import React, { use } from "react";
import User from "../assets/user.png";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { user, logoutUser } = use(AuthContext);

  const handleLogout = () => {
    logoutUser()
      .then(() => {
        alert("successful");
        
      })
      .catch((err) => {
        console.log(err.message);
      });
  };

  return (
    <div className="flex justify-between items-center">
      <div>{user && user.email}</div>
      <div className="flex items-center gap-5 text-accent">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className="flex justify-center items-center gap-2">
        <img
          className="w-12 rounded-full"
          src={`${user ? user.photoURL : User}`}
          alt=""
        />
        {user ? (
          <button
            onClick={handleLogout}
            className="btn btn-primary text-white px-10"
          >
            LogOut
          </button>
        ) : (
          <Link
            to="/auth/login"
            className="bg-primary text-white px-3 py-1.5 rounded-sm"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
