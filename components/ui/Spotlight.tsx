import { cn } from "@/lib/utils";
import { useId } from "react";

type SpotlightProps = {
  className?: string;
  fill?: string;
};

export const Spotlight = ({ className, fill = "white" }: SpotlightProps) => {
  const gradientId = useId();

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "animate-spotlight pointer-events-none absolute z-[1]  h-[169%] w-[138%] lg:w-[84%] opacity-0",
        className
      )}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
    >
      <defs>
        <radialGradient id={gradientId}>
          <stop stopColor={fill} stopOpacity=".2" />
          <stop offset=".44" stopColor={fill} stopOpacity=".16" />
          <stop offset=".72" stopColor={fill} stopOpacity=".065" />
          <stop offset="1" stopColor={fill} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx="1924.71"
        cy="273.501"
        rx="2160"
        ry="530"
        transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
        fill={`url(#${gradientId})`}
      />
    </svg>
  );
};
