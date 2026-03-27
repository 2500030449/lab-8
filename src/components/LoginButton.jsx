import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function LoginButton() {
  const { toggleLogin } = useContext(UserContext);

  return (
    <button onClick={toggleLogin}>
      Toggle Login
    </button>
  );
}

export default LoginButton;