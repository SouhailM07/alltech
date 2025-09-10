"use client";
import { FaChevronDown, FaSearch } from "react-icons/fa";
import { HiMiniBars3 } from "react-icons/hi2";
import Image from "next/image";

import logo from "/public/e824f8a1-8ce1-4158-86c5-6e625fd2b9e0.svg";
import NavbarMobile from "@/components/NavbarMobile/NavbarMobile";
import { useState } from "react";

export default function Navbar() {
  let [toggleNav, setToggleNav] = useState<boolean>(false);
  let sublinks = [
    { label: "Black Friday Deals", link: "#" },
    { label: "New Arrivals", link: "#" },
    { label: "Hot Deals 🔥", link: "#" },
    { label: "Discounts ✨", link: "#" },
  ];
  return (
    <header className="h-[3.4rem] z-[4] relative bg-my-main py-1 px-[1rem]">
      <nav className="flexBetween gap-[1rem] h-full max-w-[70rem]  mx-auto font-[500] ">
        <div className="w-[8rem]">
          <Image src={logo} alt="logo" />
        </div>
        <SearchInput />
        <ul className="max-md:hidden flex items-center gap-8 ">
          <li className="group relative">
            <div className="flex  items-end gap-2">
              <span>Category</span>
              <FaChevronDown />
            </div>
            <div
              className="absolute invisible pointer-events-none opacity-0  
                group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto   
                    w-48 translate-x-[-2rem] duration-200 translate-y-[-1rem] "
            >
              {/*  */}
              <div className="bg-my-main  rounded-md p-4 space-y-[2rem] translate-y-[2rem]">
                <div className="inline-block! py-1 capitalize border-gray-400 px-[1rem]  border-b bg-neutral-800 rounded-full">
                  Category
                </div>
                <ul className="space-y-2 text-sm ">
                  {sublinks.map((e, i) => (
                    <li key={i}>
                      <a href={e.link}>{e.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
          <li>About</li>
          <li>Faq</li>
        </ul>
        <HiMiniBars3
          onClick={() => setToggleNav(true)}
          className="md:hidden text-lg cursor-pointer"
        />
      </nav>
      {toggleNav && <NavbarMobile {...{ setToggleNav }} />}
    </header>
  );
}

export const SearchInput = () => {
  return (
    <div className="max-md:hidden flex items-center gap-4 bg-my-primary py-3 px-6 rounded-full w-[26rem] ">
      <FaSearch className="text-gray-400" />
      <input
        type="text"
        placeholder="Search gadgets, devices "
        className="text-sm w-full outline-none border-none"
      />
    </div>
  );
};
