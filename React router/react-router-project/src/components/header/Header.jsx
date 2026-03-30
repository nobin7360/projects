import React from 'react';
import { Link, NavLink } from 'react-router';
import './header.css'
const Header = () => {
    return (
        <div>
            <h3>Always stay unchanged.</h3>
            <NavLink to="/">Home</NavLink> |{" "}
            <NavLink to="/mobile">Mobile</NavLink> |{" "}
            <NavLink to="/laptops">Laptops</NavLink> |{" "}
            <NavLink to="/users">User</NavLink> |{" "}
            <NavLink to="/users2">User 2</NavLink> |{" "}
            <NavLink to="/posts">Posts</NavLink> |{" "}
        </div>
    );
};

export default Header;