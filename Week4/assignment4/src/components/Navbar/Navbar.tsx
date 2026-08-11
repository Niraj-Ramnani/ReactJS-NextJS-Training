import { NavLink } from "react-router-dom";

const Navbarr = () => {
  return (
    <nav>
      <ul>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "active-link" : ""
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "active-link" : ""
            }
          >
            About
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/user/john"
            className={({ isActive }) =>
              isActive ? "active-link" : ""
            }
          >
            User
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbarr;