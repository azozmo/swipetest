import { ReactNode } from "react";

interface IProps {
  title: string;
  value: string;
  icon?: ReactNode;
}
export const ProfileItem = ({ title, value, icon }: IProps) => {
  return (
    <div className="flex flex-col gap-4 py-4">
      <div className="flex items-center gap-5">
        <p className="text-sm dark:text-swipe-gray-300">{title}</p>
        {icon && icon}
      </div>
      <p className="text-sm dark:text-white font-medium">{value}</p>
    </div>
  );
};
