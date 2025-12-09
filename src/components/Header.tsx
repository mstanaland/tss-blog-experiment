import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";

export default function Header() {
  return (
    <header className="mx-auto my-8 flex max-w-2xl items-center justify-between p-4 text-sm">
      <nav className="flex items-baseline gap-8">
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
          Articles
        </Link>
        <Link to="/posts" className="p-1">
          Work
        </Link>
        <Link to="/posts" className="p-1">
          About
        </Link>
      </nav>

      <button className="cursor-pointer p-1">
        <Search className="h-5 w-5" />
      </button>
    </header>
  );
}
