"use client";
import { useLocale, useTranslations } from "next-intl";
import { signOut } from "next-auth/react";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { CustomDialog } from "../CustomDialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { actions } from "@/repositories";

export const ProfileCardFooter = () => {
  const t = useTranslations("Profile");
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { data: session } = useSession();
  const locale = useLocale();
  const router = useRouter();
  const handleConfirmDelete = async () => {
    setIsLoading(true);
    try {
      const res = await actions.deleteUserAction();
      if (!res?.success) {
        toast.error(res?.message);
      } else {
        toast.success(res?.message);
        await signOut();
        router.replace("/sign-in");
        return;
      }
    } catch (error) {
      console.log(error);
      toast.error(t("somethingWentWrong"));
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className={cn("flex", locale === "ar" ? "text-right!" : "text-left!")}>
      <CustomDialog
        direction={locale === "en" ? "ltr" : "rtl"}
        size="lg"
        trigger={
          <Button
            className={`text-swipe-danger text-sm font-medium
            `}
            variant={"ghost"}
          >
            {t("removeAccount")}
          </Button>
        }
        triggerAsChild={true}
        open={open}
        onOpenChange={setOpen}
        onCancel={() => setOpen(false)}
        title={t("deleteProfile")}
        description={t("confirmDelete") + session?.user?.name}
        confirmText={t("deleteProfile")}
        confirmingText={t("removing")}
        cancelText={t("cancel")}
        isLoading={isLoading}
        confirmDisabled={isLoading}
        footerBtnClass="bg-swipe-danger dark:text-swipe-gray-100 hover:bg-swipe-danger cursor-pointer"
        onConfirm={handleConfirmDelete}
      >
        <></>
      </CustomDialog>
    </div>
  );
};
