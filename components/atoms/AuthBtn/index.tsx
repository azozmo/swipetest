import { Button } from "@/components/ui/button";

interface IProps {
  isSubmitting: boolean;
  children: React.ReactNode;
}

export const AuthBtn = ({ isSubmitting, children }: IProps) => {
  return (
    <Button
      disabled={isSubmitting}
      type={"submit"}
      className="w-full text-base font-semibold text-center text-white bg-gradient-to-r from-swipe-purple-600 via-swipe-purple-800 to-swipe-purple-900 shadow-swipe-btn mt-10 py-[14px] h-[48px] cursor-pointer"
    >
      {children}
    </Button>
  );
};
