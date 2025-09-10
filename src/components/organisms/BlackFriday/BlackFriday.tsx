import { FaBolt } from "react-icons/fa";

export default function BlackFriday() {
  return (
    <ul className=" flex md:gap-[1rem] translate-y-[-1rem] -rotate-1 overflow-hidden py-1 text-sm bg-my-primary justify-start px-[1rem] md:px-[2rem]">
      {Array(10)
        .fill("")
        .map((_, i) => (
          <li key={i} className="min-w-[12rem] flex items-center gap-[1rem]">
            <FaBolt className="text-orange-300" />
            <span>Black Friday</span>
          </li>
        ))}
    </ul>
  );
}
