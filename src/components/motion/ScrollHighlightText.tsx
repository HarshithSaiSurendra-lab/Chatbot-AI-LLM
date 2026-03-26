"use client";

import { Fragment } from "react";
import { motion, useTransform, MotionValue } from "framer-motion";

interface ScrollHighlightTextProps {
  text: string;
  className?: string;
  scrollProgress: MotionValue<number>;
  progressStart: number;
  progressEnd: number;
}

function HighlightWord({
  word,
  scrollProgress,
  wordStart,
  wordEnd,
}: {
  word: string;
  scrollProgress: MotionValue<number>;
  wordStart: number;
  wordEnd: number;
}) {
  const opacity = useTransform(scrollProgress, [wordStart, wordEnd], [0.3, 1]);
  const color = useTransform(scrollProgress, [wordStart, wordEnd], ["#707070", "#FFFFFF"]);

  return (
    <motion.span style={{ opacity, color, willChange: "opacity, color" }}>
      {word}
    </motion.span>
  );
}

export function ScrollHighlightText({
  text,
  className,
  scrollProgress,
  progressStart,
  progressEnd,
}: ScrollHighlightTextProps) {
  const words = text.split(/\s+/);
  const N = words.length;

  return (
    <p className={className}>
      {words.map((word, i) => {
        const wordStart = progressStart + (i / N) * (progressEnd - progressStart);
        const wordEnd = wordStart + (1 / N) * (progressEnd - progressStart);

        return (
          <Fragment key={i}>
            <HighlightWord
              word={word}
              scrollProgress={scrollProgress}
              wordStart={wordStart}
              wordEnd={wordEnd}
            />
            {i < N - 1 ? " " : null}
          </Fragment>
        );
      })}
    </p>
  );
}
