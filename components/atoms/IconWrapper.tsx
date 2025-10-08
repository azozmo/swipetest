interface IProps {
  children: React.ReactNode;
}
export const IconWrapper = ({ children }: IProps) => {
  return (
    <div className="bg-swipe-orange-500 p-[6px] rounded-lg">{children}</div>
  );
};
