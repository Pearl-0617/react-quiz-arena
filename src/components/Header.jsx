
import { useContext } from "react";
import { SettingsContext } from "../SettingsContext";

function Header() {
  const { difficulty } = useContext(SettingsContext);

  return (
    <header className="bg-[#7f1d1d] text-white py-6 px-4 text-center shadow-md">
      <h1 className="text-3xl font-bold tracking-wide">
        React Quiz Arena
      </h1>

      <p className="text-red-100 mt-2">
        Test your knowledge and beat the leaderboard!
      </p>

      <span className="inline-block mt-3 px-3 py-1 rounded-full bg-white text-red-800 font-bold text-sm capitalize">
        {difficulty} Mode
      </span>
    </header>
  );
}

export default Header;
