interface IProps {
  title: string;
  subTitle: string;
}
export const ProfileHeader = ({ title, subTitle }: IProps) => {
  return (
    <div className="flex flex-col gap-4 dark:text-white">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-sm">{subTitle}</p>
    </div>
  );
};
