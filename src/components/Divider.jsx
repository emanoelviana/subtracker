import Text from "./Text";

export default function Divider({ label }) {
  const line = <div className="h-px w-full bg-zinc-300" />;

  if (!label) return line;

  return (
    <div className="flex w-full items-center gap-6">
      {line}
      <Text className="shrink-0" as="p" variant={"body-medium"}>
        {label}
      </Text>
      {line}
    </div>
  );
}
