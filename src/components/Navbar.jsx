import { Search, ShoppingBag, TextAlignJustify } from "lucide-react";
import React from "react";

const Navbar = () => {
  const menu = [
    { name: "Home", link: "/" },
    { name: "Plant Types ▼", link: "/" },
    { name: "More", link: "/" },
    { name: "Contact", link: "/" },
  ];
  return (
    <div>
      <nav className="flex text-(--secondary-text) items-center justify-between px-20 pt-6">
        <div className="flex items-center gap-2">
          <div className=" h-12 w-12 overflow-hidden">
            <img
              className="h-full w-full object-cover scale-115"
              src="/assets/plant6.png"
              alt="logo"
            />
          </div>
          <h1 className="text-lg font-bold">Planto</h1>
        </div>
        <div className="menu ">
          <ul className="flex items-center gap-12">
            {menu.map((item, index) => {
              return (
                <li className="text-md font-medium" key={index}>
                  <a href={item.link}>{item.name}</a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="icons flex items-center gap-4">
          <Search className="w-5 h-5" />
          <ShoppingBag className="w-5 h-5" />
          <TextAlignJustify className="w-5 h-5" strokeWidth={1.5} />
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
