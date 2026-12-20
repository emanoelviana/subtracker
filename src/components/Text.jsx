import { cva } from "class-variance-authority";
import { createElement } from "react";

const textVariants = cva("", {
  variants: {
    variant: {
      // display
      "display-large": "text-6xl leading-16 font-normal",
      "display-medium": "text-5xl leading-13 font-normal",
      "display-small": "text-4xl leading-11 font-normal",
      // headline
      "headline-large": "text-5xl leading-10 font-semibold",
      "headline-medium": "text-4xl leading-9 font-semibold",
      "headline-small": "text-2xl leading-8 font-semibold",
      // title
      "title-large": "text-xl leading-7 font-semibold",
      "title-medium": "text-base leading-6 font-semibold",
      "title-small": "text-sm leading-5 font-semibold",
      // body
      "body-large": "text-base leading-6 font-normal",
      "body-medium": "text-sm leading-5 font-normal",
      "body-small": "text-xs leading-4 font-normal",
      // label
      "label-large": "text-base leading-6 font-semibold",
      "label-medium": "text-sm leading-5 font-semibold",
      "label-small": "text-xs leading-4 font-semibold",
    },
  },
  defaultVariants: {
    variant: "body-medium",
  },
});

export default function Text({
  as = "span",
  children,
  className,
  variant,
  ...props
}) {
  return createElement(
    as,
    {
      ...props,
      className: textVariants({ variant, className }),
    },
    children,
  );
}
