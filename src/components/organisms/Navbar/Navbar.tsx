import { FaSearch } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="h-[4rem] py-1 px-[1rem]">
      <nav className="flexBetween max-w-[68rem]  mx-auto font-medium">
        <div className="w-[8rem] ">Logo</div>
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
