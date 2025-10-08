import { Separator as ShadcnSeparator } from "@/components/ui/separator";
interface IProps {
  className?: string;
  orientation?: "horizontal" | "vertical";
}
export const Separator = ({ className, orientation }: IProps) => {
  return (
    <ShadcnSeparator
      className={`bg-swipe-pink-100 ${className}`}
      orientation={orientation}
    />
  );
};
