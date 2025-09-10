"use client";
import { FaSearch } from "react-icons/fa";
import { IoCloseOutline } from "react-icons/io5";
import Image from "next/image";
import logo from "/public/e824f8a1-8ce1-4158-86c5-6e625fd2b9e0.svg";
import { useState } from "react";

export default function NavbarMobile({ setToggleNav }) {
  let sublinks = [
    { label: "Black Friday Deals", link: "#" },
    { label: "New Arrivals", link: "#" },
    { label: "Hot Deals 🔥", link: "#" },
    { label: "Discounts ✨", link: "#" },
  ];
  let [toggle, setToggle] = useState<boolean>(false);
  return (
    <div className="absolute p-[2rem] top-0 w-full left-0 flex flex-col gap-y-[1rem] bg-my-main">
      <div className="flexBetween">
        <div className="w-[8rem]">
          <Image src={logo} alt="logo" />
        </div>
        <IoCloseOutline
          onClick={() => setToggleNav(false)}
          className="text-[1.6rem] cursor-pointer"
        />
      </div>
      <SearchInput />
      <ul className="space-y-[1rem] mt-2 select-none">
        <li className="cursor-pointer">
          <span onClick={() => setToggle(!toggle)}>Category</span>
          {toggle && (
            <ul className="space-y-2  pl-[2rem] pt-[1rem]">
              {sublinks.map((e, i) => (
                <li key={i}>
                  <a href={e.link}>{e.label}</a>
                </li>
              ))}
            </ul>
          )}
        </li>
        <li>About</li>
        <li>Faq</li>
      </ul>
    </div>
  );
}

const SearchInput = () => {
  return (
    <div className=" flex items-center gap-4 bg-my-primary py-3 px-6 rounded-full  ">
      <FaSearch className="text-gray-400" />
      <input
        type="text"
        placeholder="Search gadgets, devices "
        className="text-sm w-full outline-none border-none"
      />
    </div>
  );
};
