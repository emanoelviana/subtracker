import Text from "./Text";
import TextFormField from "./TextFormField";

export default function FormField({
  title,
  component: Control = TextFormField,
  className = "",
  error,
  ...props
}) {
  return (
    <label className={`flex w-full flex-col gap-2 ${className}`}>
      <Text variant="label-medium" className="text-[#1a1a1c]">
        {title}
      </Text>
      <Control {...props} />
      {error && (
        <span role="alert" className="text-sm text-red-700">
          {error}
        </span>
      )}
    </label>
  );
}
