import { Logo } from "@/components/atoms";
import { getTranslations } from "next-intl/server";

export const LogoContent = async () => {
  const t = await getTranslations("logo");
  return (
    <div className="flex flex-col gap-4 items-center">
      <Logo />
      <div className="flex flex-col gap-2 text-swipe-gray-100">
        <p className="text-xl font-semibold text-swiper-gray-100">
          {t("title")}
        </p>
        <p className="font-semibold text-swiper-gray-100 opacity-80">
          {t("title")}
        </p>
      </div>
    </div>
  );
};
