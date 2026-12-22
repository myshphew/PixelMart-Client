import { Bell, Camera, Heart, MapPin, Send, Star } from "lucide-react";

const icons = [Heart, Camera, Send, Star, MapPin, Bell];

export function IconsArt() {
  return (
    <div
      aria-hidden
      className="absolute inset-x-[12%] top-[14%] grid h-1/2 grid-cols-3 place-items-center"
    >
      {icons.map((Icon, index) => (
        <Icon key={index} className="size-[62%]" strokeWidth={2} />
      ))}
    </div>
  );
}
