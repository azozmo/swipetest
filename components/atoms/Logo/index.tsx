import Image from "next/image";
import React from "react";

export const Logo = () => {
  return (
    <Image
      src={"/images/logo.svg"}
      alt="swipe logo"
      width={329}
      height={67}
      className="object-cover"
    />
  );
};
