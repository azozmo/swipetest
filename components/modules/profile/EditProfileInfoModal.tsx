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
import { userSchema, UserSchemaType } from "@/schema";
import { FormInput, FormSelect } from "@/components/molecules";
import { actions } from "@/repositories";

interface IProps {
  session: Session | null;
}
export const EditProfileInfoModal = ({ session }: IProps) => {
  const { update } = useSession();
  const t = useTranslations("Profile");
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const form = useForm<UserSchemaType>({
    defaultValues: {
      name: session?.user?.name ?? "",
      phone: session?.user?.phone ?? "",
      email: session?.user?.email ?? "",
      role: session?.user?.role ?? "",
      status: session?.user?.status ?? "",
    },
    resolver: zodResolver(userSchema(t)),
  });
  const onSubmit = async (data: UserSchemaType) => {
    try {
      const res = await actions.updateUserAction(data);
      if (!res?.success) {
        toast.error(res?.message);
      } else {
        await update({
          ...session,
          user: {
            ...session?.user,
            name: data.name,
            phone: data.phone,
            email: data.email,
            role: data.role,
            status: data.status,
          },
        });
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
          {t("edit")}
        </div>
      }
      size="xl"
      isLoading={isSubmitting}
      confirmDisabled={isSubmitting}
      title={t("editProfile")}
      description={t("editProfileDesc")}
      confirmText={t("update")}
      formId="updateProfile"
      open={open}
      onOpenChange={setOpen}
      confirmingText={t("editing")}
      onCancel={() => setOpen(false)}
      footerBtnClass="bg-swipe-edit dark:text-swipe-gray-100 hover:bg-swipe-edit cursor-pointer"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} id="updateProfile">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput
              control={form.control}
              name="name"
              label={t("labels.name")}
              placeholder={t("placeholders.name")}
            />
            <FormInput
              control={form.control}
              name="phone"
              label={t("labels.phone")}
              placeholder={t("placeholders.phone")}
            />
            <FormInput
              control={form.control}
              name="email"
              label={t("labels.email")}
              placeholder={t("placeholders.email")}
              type="email"
            />
            <FormSelect
              control={form.control}
              name="role"
              label={t("labels.role")}
              placeholder={t("placeholders.role")}
              options={[
                { value: "Admin", label: "Admin" },
                { value: "user", label: "User" },
              ]}
            />
            <FormSelect
              control={form.control}
              name="status"
              label={t("labels.status")}
              placeholder={t("placeholders.status")}
              options={[
                { value: "pending", label: "Pending" },
                { value: "inactive", label: "Inactive" },
              ]}
            />
          </div>
        </form>
      </Form>
    </CustomDialog>
  );
};
