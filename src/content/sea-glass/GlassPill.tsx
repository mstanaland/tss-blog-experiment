import * as React from "react";
import { cn } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";

export function GlassPill({
  children,
  className,
  ...rest
}: React.HTMLAttributes<HTMLButtonElement>) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const [x, setX] = React.useState(0);
  const [hue, setHue] = React.useState<number>(284);
  const [transitionSpeed, setTransitionSpeed] = React.useState<number>(200);

  // React.useEffect(() => {
  //   const handleMouseMove = (e: MouseEvent) => {
  //     if (!ref.current) return;

  //     const rect = ref.current.getBoundingClientRect();
  //     const mouseX = e.clientX;
  //     const mouseY = e.clientY;

  //     if (mouseY > rect.bottom + 100) {
  //       setLightDirection("center");
  //       return;
  //     }

  //     const leftEdge = rect.left - 32;
  //     const rightEdge = rect.right + 32;

  //     if (mouseX < leftEdge) {
  //       setLightDirection("left");
  //     } else if (mouseX > rightEdge) {
  //       setLightDirection("right");
  //     } else {
  //       setLightDirection("center");
  //     }
  //   };

  //   document.addEventListener("mousemove", handleMouseMove);

  //   return () => {
  //     document.removeEventListener("mousemove", handleMouseMove);
  //   };
  // }, []);

  return (
    <div
      className={className}
      style={
        {
          "--glass-pill-hue": hue,
          "--transition-speed": `${transitionSpeed}ms`,
          "--shadow-x-min": x < 0 ? "-0.5px" : x > 0 ? "0.5px" : "0px",
          "--shadow-x-max": `${x}px`,
          "--background-position": `${x * -0.33 + 50}% 3%`,
        } as React.CSSProperties
      }
    >
      <div className="flex h-64 flex-col items-center justify-center overflow-hidden rounded-xl bg-stone-100 bg-linear-to-b from-stone-50 to-stone-200">
        <div className="relative top-3 flex items-center justify-center text-6xl font-bold text-stone-400/70">
          Sea glass
        </div>
        <button
          ref={ref}
          className="glass-pill"
          // className={cn("glass-pill", {
          //   left: lightDirection === "left",
          //   right: lightDirection === "right",
          // })}
          {...rest}
        >
          <span className="glass-pill-backdrop" />
          <span className="glass-pill-content">{children}</span>
        </button>
      </div>

      <div
        className="mt-2 rounded-lg bg-zinc-50 p-4 shadow-md ring-1 shadow-zinc-800/10 ring-zinc-900/10"
        style={
          {
            "--primary": "oklch(0.6 0.006 285.885)",
          } as React.CSSProperties
        }
      >
        <div className="flex justify-between gap-10">
          <div>
            <div className="mb-2 text-xs font-medium">Light direction</div>
            <Slider
              defaultValue={[0]}
              min={-30}
              max={30}
              step={1}
              className="w-40"
              onValueChange={(values) => {
                const value = values[0];
                setTransitionSpeed(0);
                setX(value);
              }}
              onValueCommit={() => {
                setTransitionSpeed(200);
              }}
            />
          </div>
          <div className="flex-1">
            <div className="mb-2 text-xs font-medium">Hue</div>
            <Slider
              defaultValue={[284]}
              max={360}
              step={1}
              className="w-full"
              onValueChange={(values) => {
                setHue(values[0]);
                setTransitionSpeed(0);
              }}
              onValueCommit={() => {
                setTransitionSpeed(200);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
