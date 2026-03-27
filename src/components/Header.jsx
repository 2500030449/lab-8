import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Header() {
  const { isLoggedIn } = useContext(UserContext);

  return (
    <div>
      <h2>User Status: {isLoggedIn ? "Logged In" : "Logged Out"}</h2>
    </div>
  );
}

export default Header;