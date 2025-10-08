import { Bell, Settings, SquareChevronRight } from "lucide-react";
import { IconWrapper } from "../atoms";
import { ModeToggle } from "./ModeToggle";
import Image from "next/image";
import { ProfileAvatar } from "./ProfileAvatar";

export function Header() {
  return (
    <div className="flex items-center justify-between flex-wrap border-b-[1px] border-solid border-swipe-pink-100 shadow-header py-5 px-2 md:px-6 rounded-lg">
      <SquareChevronRight className="w-6 h-6 cursor-pointer" />
      <div className="flex items-center gap-3 flex-wrap">
        <IconWrapper>
          <div className="flex items-center gap-3">
            <ModeToggle />
            <Image
              src={"/icons/lightblub.svg"}
              alt="light blub"
              width={32}
              height={32}
              className="object-cover cursor-pointer text-amber-200"
            />
          </div>
        </IconWrapper>
        <IconWrapper>
          <Bell className="w-7 h-7 object-cover cursor-pointer" />
        </IconWrapper>
        <IconWrapper>
          <Settings className="w-7 h-7 object-cover cursor-pointer" />
        </IconWrapper>
        <ProfileAvatar />
      </div>
    </div>
  );
}
