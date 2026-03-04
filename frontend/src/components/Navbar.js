import { Link, useNavigate } from "react-router-dom";

function Navbar(){

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return(

    <nav className="navbar navbar-dark bg-dark px-4">

      <Link className="navbar-brand" to="/courses">
        Student Manager
      </Link>

      <button
        className="btn btn-danger"
        onClick={logout}
      >
        Logout
      </button>

    </nav>

  );
}

export default Navbar;