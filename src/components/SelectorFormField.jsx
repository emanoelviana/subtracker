import { RiArrowDownSLine } from "@remixicon/react";
import Icon from "./Icon";
import { fieldControl } from "./fieldStyles";

export default function SelectorFormField({
  options = [],
  label,
  placeholder = label,
  className,
  children,
  ...props
}) {
  return (
    <span className="relative block w-full">
      <select
        {...props}
        className={fieldControl({
          className: [
            "block h-12 appearance-none pr-12 has-[option[data-placeholder]:checked]:text-[#b3b3bc] [&_option]:text-[#1a1a1c]",
            className,
          ],
        })}
      >
        {placeholder && (
          <option value="" data-placeholder="">
            {placeholder}
          </option>
        )}
        {options.map(({ value, label, disabled }) => (
          <option key={value} value={value} disabled={disabled}>
            {label}
          </option>
        ))}
        {children}
      </select>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#1a1a1c]"
      >
        <Icon Icon={RiArrowDownSLine} size={20} />
      </span>
    </span>
  );
}
