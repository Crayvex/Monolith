import { NavLink, useLocation, Link } from "react-router-dom";
import { User, Search, ShoppingCart } from "lucide-react";
import { useEffect } from "react";

const Navbar = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  return (
    <section id="Navbar-landing">
      <div className="flex gap-4 justify-start items-center">
        <a href="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <h1>MONOLITH</h1>
        </a>
        <div className="hidden md:flex gap-4 justify-start items-center">
          <Link
            to="/#Collection"
            className={`font-light ${location.hash === "#Collection" ? "active" : ""}`}
          >
            Collection
          </Link>
          <Link
            to="/#Trending"
            className={`font-light ${location.hash === "#Trending" ? "active" : ""}`}
          >
            Trending
          </Link>
          <Link
            to="/#About"
            className={`font-light ${location.hash === "#About" ? "active" : ""}`}
          >
            About
          </Link>
          <NavLink to={"/drop"} className={"font-light"}>
            Drops
          </NavLink>
        </div>
      </div>
      <div className="flex items-center gap-4 cursor-pointer">
        <User className="hover:text-gray-300 transition-all duration-300 " />
        <Search className="hover:text-gray-300 transition-all duration-300 " />
        <ShoppingCart className="hover:text-gray-300 transition-all duration-300 " />
      </div>
    </section>
  );
};

export default Navbar;
