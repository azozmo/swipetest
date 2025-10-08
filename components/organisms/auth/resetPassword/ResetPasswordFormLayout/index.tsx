import { FormLayout, Separator } from "@/components/atoms";
import { AuthFormHeaderContent } from "@/components/molecules";
import { ResetPasswordForm } from "../ResetPasswordForm";
import { getTranslations } from "next-intl/server";

export const ResetPasswordFormLayout = async () => {
  const t = await getTranslations("ResetPassword");
  return (
    <FormLayout>
      <AuthFormHeaderContent
        title={t("resetPassword")}
        subtitle={t("enterEmail")}
      />
      <Separator />
      <ResetPasswordForm />
    </FormLayout>
  );
};
