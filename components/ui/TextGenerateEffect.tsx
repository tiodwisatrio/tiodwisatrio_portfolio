import { Fragment } from "react";
import { cn } from "@/lib/utils";

export function TextGenerateEffect({
  words,
  className,
  breakAfter,
  highlightWord,
  highlightFromIndex,
}: {
  words: string;
  className?: string;
  breakAfter?: number;
  highlightWord?: string;
  highlightFromIndex?: number;
}) {
  return (
    <h1 className={cn("my-4 font-bold leading-snug tracking-wide", className)}>
      {words.split(" ").map((word, index) => (
        <Fragment key={`${index}-${word}`}>
          {index > 0 && (index === (breakAfter ?? -1) + 1 ? <br /> : " ")}
          <span
            className={cn(
              "hero-word",
              word === highlightWord || (highlightFromIndex !== undefined && index >= highlightFromIndex)
                ? "-mb-[0.2em] pb-[0.2em] bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700 bg-clip-text text-transparent"
                : index > 3
                  ? "text-blue-500"
                  : "text-white",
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
