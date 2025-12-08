import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";

export default function Header() {
  return (
    <header className="max-w-2xl mx-auto p-4 my-8 text-sm flex justify-between items-center">
      <nav className="flex gap-8 items-baseline">
        <Link
          to="/"
          className="p-1"
          activeProps={{
            className: "font-medium underline decoration-2 underline-offset-6",
          }}
        >
          Home
        </Link>
        <Link to="/posts" className="p-1">
          Code
        </Link>
        <Link to="/posts" className="p-1">
          Design
        </Link>
        <Link to="/posts" className="p-1">
          Photo
        </Link>
      </nav>

      <button className="p-1 cursor-pointer">
        <Search className="w-5 h-5" />
      </button>
    </header>
  );
}
