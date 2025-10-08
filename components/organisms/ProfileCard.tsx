import React from "react";
import {
  ProfileCardFooter,
  ProfileCardHeader,
  ProfileContentCard,
} from "../modules";
import { auth } from "@/auth";

export const ProfileCard = async () => {
  const session = await auth();

  return (
    <div className="px-2 md:px-10 py-3 md:py-8 bg-swipe-orange-500 rounded-2xl flex flex-col gap-7 md:gap-10">
      <ProfileCardHeader session={session} />
      <ProfileContentCard session={session} />
      <ProfileCardFooter />
    </div>
  );
};
