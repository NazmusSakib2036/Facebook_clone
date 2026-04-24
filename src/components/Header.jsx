
import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div style={{ padding: '10px', background: '#4267B2', color: 'white' }}>
      <Link to="/" style={{ color: 'white', marginRight: '15px' }}>Home</Link>
      <Link to="/profile" style={{ color: 'white', marginRight: '15px' }}>Profile</Link>
      <Link to="/login" style={{ color: 'white' }}>Login</Link>
    </div>
  );
};

export default Header;
