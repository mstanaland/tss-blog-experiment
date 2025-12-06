import { Link } from "@tanstack/react-router";

import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [groupedExpanded, setGroupedExpanded] = useState<
    Record<string, boolean>
  >({});

  return (
    <header className="max-w-2xl mx-auto p-4 flex gap-4 items-center bg-gray-800 text-white shadow-lg mb-4">
      <Link to="/">ThatMichael</Link>

      <Link to="/posts">Posts</Link>
    </header>
  );
}
