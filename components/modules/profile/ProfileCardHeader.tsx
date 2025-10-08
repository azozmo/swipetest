import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { EditProfileInfoModal } from "./EditProfileInfoModal";
import { Session } from "next-auth";

interface IProps {
  session: Session | null;
}
export const ProfileCardHeader = async ({ session }: IProps) => {
  return (
    <div className="flex justify-between items-center gap-2 flex-wrap border-b">
      <div className="flex gap-3 md:gap-6">
        <Image
          src={"/images/profile.svg"}
          alt="profile svg"
          width={102}
          height={102}
          className="object-cover rounded-full w-full h-full"
        />
        <div className="flex flex-col gap-4 items-start">
          <h4 className="font-medium dark:text-swipe-gray-100 text-base text-nowrap">
            {session?.user?.name}
          </h4>
          <p className="text-sm dark:text-swipe-gray-300 font-medium">
            {session?.user?.role}
          </p>
          <Badge className="bg-swipe-active-bg py-2 px-4 rounded-full">
            <p className="text-swipe-active text-sm font-medium">
              {session?.user?.status ?? "Status"}
            </p>
          </Badge>
        </div>
      </div>
      <EditProfileInfoModal session={session} />
    </div>
  );
};
