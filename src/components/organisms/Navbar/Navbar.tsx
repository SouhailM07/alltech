import { FaSearch } from "react-icons/fa";
import Image from "next/image";
import logo from "/public/e824f8a1-8ce1-4158-86c5-6e625fd2b9e0.svg";

export default function Navbar() {
  return (
    <header className="h-[3.4rem] z-[4] relative bg-my-main py-1 px-[1rem]">
      <nav className="flexBetween h-full max-w-[70rem]  mx-auto font-[500] ">
        <div className="w-[8rem]">
          <Image src={logo} alt="logo" />
        </div>
        <SearchInput />
        <ul className="flex items-center gap-8">
          <li>Category</li>
          <li>About</li>
          <li>Faq</li>
        </ul>
      </nav>
    </header>
  );
}

const SearchInput = () => {
  return (
    <div className="flex items-center gap-4 bg-my-primary py-3 px-6 rounded-full w-[26rem] ">
      <FaSearch className="text-gray-400" />
      <input
        type="text"
        placeholder="Search gadgets, devices"
        className="text-sm "
      />
    </div>
  );
};
