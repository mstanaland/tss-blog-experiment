import * as React from "react";
import { cx } from "@/utils";

export function GlassPill({
  children,
  className,
  ...rest
}: React.HTMLAttributes<HTMLButtonElement>) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const [mousePosition, setMousePosition] = React.useState<
    "left" | "right" | "center"
  >("center");

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      if (mouseY > rect.bottom + 64) {
        setMousePosition("center");
        return;
      }

      const leftEdge = rect.left - 32;
      const rightEdge = rect.right + 32;

      if (mouseX < leftEdge) {
        setMousePosition("left");
      } else if (mouseX > rightEdge) {
        setMousePosition("right");
      } else {
        setMousePosition("center");
      }
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="relative flex h-64 flex-col items-center justify-center overflow-hidden rounded-xl bg-stone-100 bg-linear-to-b from-stone-50 to-stone-200">
      <div className="relative top-3 flex items-center justify-center text-7xl font-bold text-stone-400/70">
        Sea glass
      </div>
      <button
        ref={ref}
        className={cx("glass-pill", className, {
          left: mousePosition === "left",
          right: mousePosition === "right",
        })}
        {...rest}
      >
        <span className="glass-pill-backdrop" />
        <span className="glass-pill-content">{children}</span>
      </button>
    </div>
  );
}
