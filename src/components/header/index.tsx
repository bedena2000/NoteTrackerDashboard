import { GiNotebook } from "react-icons/gi";
import { GoProjectRoadmap } from "react-icons/go";
import { CiSun } from "react-icons/ci";
import { FaMoon } from "react-icons/fa6";

import { Link } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "../theme/ThemeToggle";
import { themeClasses } from "../../helpers";

interface HeaderProps {
  classNames?: string;
}

export function Header({ classNames }: HeaderProps) {
  const [toggle, setToggle] = useState(true);
  const { theme, toggleTheme } = useTheme();

  const handleTheme = () => {
    setToggle(!toggle);
    toggleTheme();
  };

  return (
    <div
      className={`flex flex-col justify-between  shadow-xl text-black dark:text-white bg--color-4 dark:bg--color-2 ${classNames}`}
    >
      <div>
        <Link to="/">
          <div className="flex items-center gap-1 p-4">
            <GiNotebook size={42} />
            <h2 className="text-3xl font-bold">Note Tracker</h2>
          </div>
        </Link>

        <div className="mt-12">
          <div className="p-4 mb-4 text-black-400 dark:text-gray-400">
            <p>ALL BOARDS (8)</p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="px-4 text-black-400 dark:text-gray-400 py-2 rounded-r-4xl bg-none hover:bg-gray-700 dark:hover:bg-gray-400 hover:text-white cursor-pointer flex items-center gap-2 transition-all duration-200">
              <GoProjectRoadmap size={20} />
              <p className="text-lg">Platform Lounch</p>
            </div>
          </div>

          <div className="mt-6 px-4 py-2 rounded-r-4xl bg-none hover:bg-4 cursor-pointer flex items-center gap-2 text-gray-600 dark:text-blue-400">
            <GoProjectRoadmap size={20} />
            <Link to="/create" className="text-xl">
              +Create New Board
            </Link>
          </div>
        </div>
      </div>

      <div className="p-4 bg--color-1 mb-4 mr-4 ml-4 rounded-2xl text-center">
        <div className="flex justify-center items-center gap-4">
          <CiSun size={24} />
          <div
            onClick={handleTheme}
            className="relative w-12 h-6 flex px-1 cursor-pointer rounded-full bg--color-2"
          >
            <div
              className={`transition-all duration-150 absolute top-1/2 bottom-1/2 -translate-y-1/2 rounded-full w-4 h-4 bg-white ${
                toggle ? "translate-x-[146%]" : "translate-x-0"
              }`}
            ></div>
          </div>
          <FaMoon size={24} />
        </div>
      </div>
    </div>
  );
}
