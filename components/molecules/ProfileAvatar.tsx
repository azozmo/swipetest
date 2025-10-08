"use client";
import Image from "next/image";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";
import { signOut } from "next-auth/react";
export const ProfileAvatar = () => {
  const t = useTranslations("Profile");
  const handleLogout = async () => {
    await signOut();
  };
  return (
    <div className="relative">
      <Popover>
        <PopoverTrigger>
          <Image
            src="/images/profile.svg"
            width={48}
            height={48}
            alt="profile image"
            className="object-cover"
          />
        </PopoverTrigger>
        <PopoverContent>
          <div className="grid gap-4">
            <div className="space-y-2">
              <Button
                variant={"ghost"}
                className="w-full"
                onClick={handleLogout}
              >
                {t("logout")}
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <div className="absolute right-0 bottom-2 bg-green-500 w-3 h-3 rounded-full border border-white border-solid"></div>
    </div>
  );
};
