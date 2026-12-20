import Text from "./Text";
import TextFormField from "./TextFormField";

export default function FormField({
  title,
  component: Control = TextFormField,
  className = "",
  ...props
}) {
  return (
    <label className={`flex w-full flex-col gap-2 ${className}`}>
      <Text variant="label-medium" className="text-[#1a1a1c]">
        {title}
      </Text>
      <Control {...props} />
    </label>
  );
}
