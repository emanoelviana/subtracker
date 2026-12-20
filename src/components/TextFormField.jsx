import { fieldControl } from "./fieldStyles";

export default function TextFormField({
  label,
  placeholder = label,
  className,
  ...props
}) {
  return (
    <input
      type="text"
      {...props}
      placeholder={placeholder}
      className={fieldControl({
        className: ["placeholder:text-[#b3b3bc]", className],
      })}
    />
  );
}
