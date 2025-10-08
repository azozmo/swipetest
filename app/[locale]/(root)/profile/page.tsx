import { ProfileCard } from "@/components/organisms";
import { ProfileHeader } from "@/components/modules";
import { getTranslations } from "next-intl/server";

const ProfilePage = async () => {
  const t = await getTranslations("Profile");
  return (
    <div className="p-2 md:p-6 flex flex-col gap-6">
      <ProfileHeader title={t("personal")} subTitle={t("manage")} />
      <ProfileCard />
    </div>
  );
};

export default ProfilePage;
