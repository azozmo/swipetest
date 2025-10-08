"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { AuthFormFooter, FormInput, FormSelect } from "@/components/molecules";
import { Form } from "@/components/ui/form";
import { registerSchema, RegisterSchemaType } from "@/schema";
import { AuthBtn } from "@/components/atoms";
import { actions } from "@/repositories";
import { useAuthStore } from "@/store";

export const RegisterForm = () => {
  const t = useTranslations("RegisterForm");
  const router = useRouter();
  const { setEmail } = useAuthStore();
  const form = useForm<RegisterSchemaType>({
    defaultValues: {
      name: "",
      phone: "",
      password: "",
      email: "",
      role: "",
      status: "",
    },
    resolver: zodResolver(registerSchema(t)),
  });
  const onSubmit = async (data: RegisterSchemaType) => {
    try {
      const res = await actions.registerAction(data);
      if (!res?.success) {
        toast.error(res?.message);
      } else {
        toast.success(res?.message);
        setEmail(res?.data?.email);
        router.push("/send-otp");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };
  const isSubmitting = form.formState.isSubmitting;
  return (
    <div className="flex flex-col gap-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput
              control={form.control}
              name="name"
              label={t("labels.name")}
              placeholder={t("placeholders.name")}
              labelClass="!text-swipe-gray-100"
              className="text-swipe-gray-100 placeholder:text-swipe-gray-100"
            />
            <FormInput
              control={form.control}
              name="phone"
              label={t("labels.phone")}
              placeholder={t("placeholders.phone")}
              labelClass="!text-swipe-gray-100"
              className="text-swipe-gray-100 placeholder:text-swipe-gray-100"
            />
            <FormInput
              control={form.control}
              name="email"
              label={t("labels.email")}
              placeholder={t("placeholders.email")}
              type="email"
              labelClass="!text-swipe-gray-100"
              className="text-swipe-gray-100 placeholder:text-swipe-gray-100"
            />
            <FormInput
              control={form.control}
              name="password"
              label={t("labels.password")}
              placeholder={t("placeholders.password")}
              type="password"
              labelClass="!text-swipe-gray-100"
              className="text-swipe-gray-100 placeholder:text-swipe-gray-100"
            />
            <FormSelect
              control={form.control}
              name="role"
              label={t("labels.role")}
              placeholder={t("placeholders.role")}
              options={[
                { value: "admin", label: "Admin" },
                { value: "user", label: "User" },
              ]}
              labelClass="!text-swipe-gray-100"
              className="!text-swipe-gray-100"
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
              labelClass="!text-swipe-gray-100"
              className="!text-swipe-gray-100"
            />
          </div>
          <AuthBtn isSubmitting={isSubmitting}>
            {isSubmitting ? t("submitting") : t("createAccount")}
          </AuthBtn>
        </form>
      </Form>
      <AuthFormFooter
        content={t("haveAccount")}
        linkContent={t("login")}
        link={`/sign-in`}
      />
    </div>
  );
};
