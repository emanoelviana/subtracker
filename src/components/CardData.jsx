import { cva, cx } from "class-variance-authority";
import Text from "./Text";

const valueStyles = cva("font-semibold text-[#1a1a1c]", {
  variants: {
    viewport: {
      mobile: "text-[32px] leading-10",
      desktop: "text-[40px] leading-12",
      responsive: "text-[32px] leading-10 md:text-[40px] md:leading-12",
    },
  },
  defaultVariants: { viewport: "responsive" },
});

export default function CardData({
  title = "label",
  value = "0",
  viewport,
  className,
  ...props
}) {
  return (
    <dl
      {...props}
      className={cx(
        "flex w-fit max-w-100 flex-col gap-6 rounded-lg border border-[#ceced4] bg-white p-4",
        className,
      )}
    >
      <Text as="dt" variant="label-medium" className="text-[#737382]">
        {title}
      </Text>
      <Text as="dd" variant={null} className={valueStyles({ viewport })}>
        {value}
      </Text>
    </dl>
  );
}
