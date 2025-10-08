"use client";
import { Pencil } from "lucide-react";
import { useTranslations } from "next-intl";
import { Session } from "next-auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSession } from "next-auth/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CustomDialog } from "../CustomDialog";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { changePasswordSchema, ChangePasswordSchemaType } from "@/schema";
import { FormInput, FormSelect } from "@/components/molecules";
import { actions } from "@/repositories";

export const EditPasswordModal = () => {
  const { update } = useSession();
  const t = useTranslations("Profile");
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const form = useForm<ChangePasswordSchemaType>({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
    },
    resolver: zodResolver(changePasswordSchema(t)),
  });
  const onSubmit = async (data: ChangePasswordSchemaType) => {
    try {
      const res = await actions.changePasswordAction(data);
      console.log("last response ", res);
      if (!res?.success) {
        toast.error(res?.message);
      } else {
        toast.success(res?.message);
        router.refresh();
        setOpen(false);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };
  const isSubmitting = form.formState.isSubmitting;
  return (
    <CustomDialog
      trigger={
        <div className="flex items-center gap-2 btn-blue">
          <Pencil className="w-[14px] h-[14px]" />
        </div>
      }
      size="lg"
      isLoading={isSubmitting}
      confirmDisabled={isSubmitting}
      title={t("changePassword")}
      description={t("changePasswordDesc")}
      confirmText={t("changePassword")}
      formId="updatePassword"
      open={open}
      onOpenChange={setOpen}
      onCancel={() => setOpen(false)}
      footerBtnClass="bg-swipe-edit dark:text-swipe-gray-100 hover:bg-swipe-edit cursor-pointer"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} id="updatePassword">
          <div className="grid grid-cols-1 gap-4">
            <FormInput
              control={form.control}
              name="oldPassword"
              label={t("currentPassword")}
              placeholder={t("currentPasswordPlaceholder")}
            />
            <FormInput
              control={form.control}
              name="newPassword"
              label={t("newPassword")}
              placeholder={t("newPasswordPlaceholder")}
            />
          </div>
        </form>
      </Form>
    </CustomDialog>
  );
};
