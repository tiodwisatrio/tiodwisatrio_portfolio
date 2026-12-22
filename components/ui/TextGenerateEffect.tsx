import { Fragment } from "react";
import { cn } from "@/lib/utils";

export function TextGenerateEffect({
  words,
  className,
}: {
  words: string;
  className?: string;
}) {
  return (
    <h1 className={cn("my-4 font-bold leading-snug tracking-wide", className)}>
      {words.split(" ").map((word, index) => (
        <Fragment key={`${index}-${word}`}>
          {index > 0 && " "}
          <span
            className={cn(
              "hero-word",
              index > 3 ? "text-purple" : "text-black dark:text-white",
            )}
            style={{ animationDelay: `${index * 24}ms` }}
          >
            {word}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
