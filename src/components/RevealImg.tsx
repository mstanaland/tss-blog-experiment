import * as React from "react";

interface RevealImgProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  once?: boolean;
  animationDelay?: number;
  revealOrder?: number;
}

export function RevealImg({
  once = true,
  animationDelay,
  revealOrder,
  className = "",
  ...rest
}: RevealImgProps) {
  const ref = React.useRef<HTMLImageElement>(null);
  const [visible, setVisible] = React.useState(false);

  const delay = revealOrder ? revealOrder * 75 : animationDelay;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          setVisible(false);
        }
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return (
    <img
      ref={ref}
      className={`reveal-pop ${visible ? "visible" : ""} ${className}`}
      {...rest}
      style={
        delay
          ? ({
              "--reveal-pop-delay": `${delay}ms`,
            } as React.CSSProperties)
          : undefined
      }
    />
  );
}
