import { Session } from "next-auth";
import { useTranslations } from "next-intl";
import { ProfileItem } from "./ProfileItem";
import { Badge } from "@/components/ui/badge";
import { Pencil } from "lucide-react";
import { EditPasswordModal } from "./EditPasswordModal";

interface IProps {
  session: Session | null;
}
export const ProfileContentCard = ({ session }: IProps) => {
  const t = useTranslations("Profile");
  return (
    <div className="flex flex-col gap-6 border-b">
      <h1 className="text-base font-medium dark:text-swipe-gray-100">
        {t("peronalInfo")}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ProfileItem title={t("name")} value={session?.user?.name || ""} />
        <Badge className="bg-swipe-active-bg py-2 px-4 rounded-full h-fit">
          <p className="text-swipe-active text-sm font-medium">
            {session?.user?.status ?? "Status"}
          </p>
        </Badge>
        <ProfileItem
          title={t("password")}
          value={"*******"}
          icon={<EditPasswordModal />}
        />
        <ProfileItem title={t("email")} value={session?.user?.email || ""} />
        <ProfileItem title={t("role")} value={session?.user?.role || ""} />
        <ProfileItem title={t("phone")} value={session?.user?.phone || ""} />
      </div>
    </div>
  );
};
