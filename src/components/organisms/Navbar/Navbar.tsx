import { FaChevronDown, FaSearch } from "react-icons/fa";
import Image from "next/image";
import logo from "/public/e824f8a1-8ce1-4158-86c5-6e625fd2b9e0.svg";

export default function Navbar() {
  let sublinks = [
    { label: "Black Friday Deals", link: "#" },
    { label: "New Arrivals", link: "#" },
    { label: "Hot Deals 🔥", link: "#" },
    { label: "Discounts ✨", link: "#" },
  ];
  return (
    <header className="h-[3.4rem] z-[4] relative bg-my-main py-1 px-[1rem]">
      <nav className="flexBetween h-full max-w-[70rem]  mx-auto font-[500] ">
        <div className="w-[8rem]">
          <Image src={logo} alt="logo" />
        </div>
        <SearchInput />
        <ul className="flex items-center gap-8 ">
          <li className="group">
            <div className="flex items-end gap-2">
              <span>Category</span>
              <FaChevronDown />
            </div>
            <div className="font-normal hidden group-hover:block absolute p-[1rem] rounded-md space-y-[1rem] bg-my-main w-[12rem] translate-x-[-2rem] translate-y-[1rem]">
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
          </li>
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
