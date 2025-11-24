import { Link } from "react-router-dom";
const NavBar = () => {
  return (
    <>
      <div className="navbar">
        <div className="logo">LOGO</div>
        <div className="linkstyle">
          <Link className="linklist" to="/">
            String
          </Link>
          <Link className="linklist" to="/boolean">
            Boolean
          </Link>
          <Link className="linklist" to="/numbers">
            Numbers
          </Link>
        </div>
      </div>
    </>
  );
};

export default NavBar;