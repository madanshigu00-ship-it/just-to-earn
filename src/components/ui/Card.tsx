import { HTMLAttributes } from "react";
import { clsx } from "clsx";

export const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={clsx(
      "glass rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-panel",
      className
    )}
    {...props}
  />
);
