import React from "react";
import logo from "../../assets/logo.png";
import { format } from "date-fns";
const Header = () => {
  return (
    <div className="flex justify-center items-center flex-col mb-3 mt-2">
      <img className="w-[400px]" src={logo} alt="Dragon News Logo" />
      <p className="text-accent">Journalism without fear and favour</p>

      <p className="font-semibold text-accent">
        {format(new Date(), "EEEE, MMMM do, yyyy")}
      </p>
    </div>
  );
};

export default Header;
