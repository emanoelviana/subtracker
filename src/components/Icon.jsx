import { RiEmojiStickerLine } from "@remixicon/react";

export default function Icon({
  Icon: IconComponent = RiEmojiStickerLine,
  size = 24,
  color = "currentColor",
  className = "",
}) {
  return <IconComponent size={size} color={color} className={className} />;
}
