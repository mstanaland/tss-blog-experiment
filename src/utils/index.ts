import * as React from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import type { ClassValue } from "clsx";

export function cx(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function useLoaded(className: string = "loaded") {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    ref.current?.classList.add(className);
  }, []);

  return ref;
}

export function formatDate(date: Date) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return formatter.format(date);
}
