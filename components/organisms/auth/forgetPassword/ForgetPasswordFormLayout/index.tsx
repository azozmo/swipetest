import { FormLayout, Separator } from "@/components/atoms";
import { AuthFormHeaderContent } from "@/components/molecules";
import { ForgetPasswordForm } from "../ForgetPasswordForm";
import { getTranslations } from "next-intl/server";

export const ForgetPasswordFormLayout = async () => {
  const t = await getTranslations("forgetPassword");
  return (
    <FormLayout>
      <AuthFormHeaderContent
        title={t("forgetPasswordtitle")}
        subtitle={t("enterEmail")}
      />
      <Separator />
      <ForgetPasswordForm />
    </FormLayout>
  );
};
