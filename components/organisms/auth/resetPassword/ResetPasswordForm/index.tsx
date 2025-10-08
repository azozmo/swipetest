"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { AuthFormFooter, FormInput } from "@/components/molecules";
import { Form } from "@/components/ui/form";
import { AuthBtn } from "@/components/atoms";

import { resetPasswordSchema, ResetPasswordSchemaType } from "@/schema";

export const ResetPasswordForm = () => {
  const t = useTranslations("ResetPassword");
  const form = useForm<ResetPasswordSchemaType>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(resetPasswordSchema(t)),
  });
  const onSubmit = (data: ResetPasswordSchemaType) => {
    console.log(data);
  };
  const isSubmitting = form.formState.isSubmitting;
  return (
    <div className="flex flex-col gap-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
            <FormInput
              control={form.control}
              name="password"
              label={t("newPassword")}
              placeholder={t("newPasswordPlaceholder")}
              type="password"
              className="text-swipe-gray-100 placeholder:text-swipe-gray-100"
              labelClass="text-swipe-gray-100"
            />
            <FormInput
              control={form.control}
              name="confirmPassword"
              label={t("confirmPassword")}
              placeholder={t("confirmPasswordPlaceholder")}
              type="password"
              className="text-swipe-gray-100 placeholder:text-swipe-gray-100"
              labelClass="text-swipe-gray-100"
            />
          </div>
          <AuthBtn isSubmitting={isSubmitting}>
            {isSubmitting ? t("submitting") : t("resetPasswordBtn")}
          </AuthBtn>
        </form>
      </Form>
      <AuthFormFooter
        content={t("rememberPassword")}
        linkContent={t("login")}
        link={`/sign-in`}
      />
    </div>
  );
};
