import Navbar from "./Navbar.jsx";
import { useState } from "react";

function Header() {
  const [stateButton, setstate] = useState(false);
  const navbarControl = () => {
    setstate(!stateButton);
  };

  return (
    <>
      <header className="w-full flex justify-between items-center">
        <img className="w-16" src="../images/logo.svg" alt="" />
        <Navbar state={stateButton} setState={setstate} />
        <button onClick={navbarControl} className={`block md:hidden`}>
          <img
            className={`${stateButton ? "opacity-0 rotate-90" : "opacity-100 rotate-0"} transition-all duration-500 ease-in-out`}
            src="../images/icon-menu.svg"
            alt=""
          />
        </button>
      </header>
    </>
  );
}

export default Header;
