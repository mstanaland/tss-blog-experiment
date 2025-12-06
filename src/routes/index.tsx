import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return <div className="max-w-2xl mx-auto">This is the home page</div>;
}
