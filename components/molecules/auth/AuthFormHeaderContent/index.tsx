interface IProps {
  title: string;
  subtitle: string;
}
export const AuthFormHeaderContent = ({ title, subtitle }: IProps) => {
  return (
    <div className="flex gap-3 flex-col">
      <h2 className="text-2xl font-semibold text-swipe-gray-100">{title}</h2>
      <p className="text-base text-swipe-gray-100">{subtitle}</p>
    </div>
  );
};
