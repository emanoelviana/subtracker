import { RiUser2Line } from "@remixicon/react";
import { cva } from "class-variance-authority";
import Icon from "./Icon";
import Text from "./Text";

const avatarVariants = cva(
  "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-black text-white",
  {
    variants: {
      size: {
        small: "size-8",
        medium: "size-10",
        large: "size-14",
      },
    },
  },
);

export default function Avatar({
  initial = "E",
  size = "large",
  variant = "text",
  className,
  ...props
}) {
  return (
    <span
      role={props["aria-label"] ? "img" : undefined}
      {...props}
      className={avatarVariants({ size, className })}
    >
      {variant === "icon" ? (
        <Icon Icon={RiUser2Line} size={size === "small" ? 16 : 20} />
      ) : (
        <Text
          variant={size === "small" ? "title-medium" : "title-large"}
          className="whitespace-nowrap"
        >
          {initial}
        </Text>
      )}
    </span>
  );
}
