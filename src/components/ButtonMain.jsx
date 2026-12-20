import { cva } from "class-variance-authority";
import Icon from "./Icon";
import Text from "./Text";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg whitespace-nowrap enabled:cursor-pointer disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        dark: "bg-black text-zinc-50",
        light: "bg-white text-zinc-900",
        neutral: "bg-zinc-200 text-zinc-900",
        outlined: "bg-white text-zinc-90 inset-ring inset-ring-[#ceced4]",
        disabled: "bg-[#f0f0f0] text-[#b3b3bc]",
      },
      breakpoint: {
        mobile: "h-10 px-4",
        desktop: "h-12 px-4",
        responsive: "h-10 px-4 md:h-12 md:px-4",
      },
    },
    defaultVariants: { variant: "dark" },
  },
);

export default function ButtonMain({
  children,
  variant,
  breakpoint = "responsive",
  disabled = false,
  type = "button",
  className,
  leftIcon,
  rightIcon,
  showLeftIcon = false,
  showRightIcon = false,
  ...props
}) {
  const isDisabled = disabled || variant === "disabled";

  return (
    <button
      {...props}
      type={type}
      disabled={isDisabled}
      className={buttonVariants({
        variant: isDisabled ? "disabled" : variant,
        breakpoint,
        className,
      })}
    >
      {showLeftIcon && <Icon Icon={leftIcon} />}
      <Text
        variant={breakpoint === "desktop" ? "label-large" : "label-medium"}
        className={
          breakpoint === "responsive" ? "md:text-base md:leading-6" : undefined
        }
      >
        {children}
      </Text>
      {showRightIcon && <Icon Icon={rightIcon} />}
    </button>
  );
}
