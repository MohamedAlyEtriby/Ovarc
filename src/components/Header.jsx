import React, { useContext } from "react";
import Searchbar from "./Searchbar";
import { AuthContext } from "../context/contextApi";

const Header = ({ addNew, title, buttonTitle }) => {
  const { user } = useContext(AuthContext);
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-2 ">
        <h1 className="text-lg ">{title || "Authors List"}</h1>
        <Searchbar />
      </div>
      <button
        className="bg-main text-white rounded px-4 py-2"
        onClick={() => {
          addNew();
        }}
        disabled={!user}
      >
        {buttonTitle || `Add New ${title.split(" ")[0]}`}
      </button>
    </div>
  );
};

export default Header;
