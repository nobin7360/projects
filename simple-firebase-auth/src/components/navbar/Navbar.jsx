import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav className=" flex justify-around items-center">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/login">Login</NavLink>
      <NavLink to="/service">Services</NavLink>
    </nav>
  );
};

export default Navbar;
