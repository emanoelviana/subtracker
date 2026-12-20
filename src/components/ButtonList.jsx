import { cx } from "class-variance-authority";
import Icon from "./Icon";
import Text from "./Text";

export default function ButtonList({
  children,
  label,
  breakpoint = "responsive",
  leftIcon,
  rightIcon,
  showLeftIcon = Boolean(leftIcon),
  showRightIcon = Boolean(rightIcon),
  type = "button",
  className,
  ...props
}) {
  return (
    <button
      {...props}
      type={type}
      className={cx(
        "inline-flex h-8 items-center gap-2 py-1 whitespace-nowrap text-[#4e4e55] enabled:cursor-pointer disabled:cursor-not-allowed",
        className,
      )}
    >
      {showLeftIcon && <Icon Icon={leftIcon} />}
      <Text
        variant={breakpoint === "desktop" ? "label-large" : "label-medium"}
        className={
          breakpoint === "responsive" ? "md:text-base md:leading-6" : undefined
        }
      >
        {children ?? label}
      </Text>
      {showRightIcon && <Icon Icon={rightIcon} />}
    </button>
  );
}
