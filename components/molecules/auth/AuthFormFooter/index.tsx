"use client";
import { Link } from "@/i18n/navigation";

interface IProps {
  content: string;
  linkContent: string;
  link: string;
}

export const AuthFormFooter = ({ content, linkContent, link }: IProps) => {
  return (
    <div className="flex items-center justify-center gap-2">
      <p className="text-sm text-swipe-gray-100 font-medium">{content}</p>
      <Link
        href={link}
        prefetch={true}
        className="text-sm text-swipe-gray-100 font-semibold cursor-pointer"
      >
        {linkContent}
      </Link>
    </div>
  );
};
