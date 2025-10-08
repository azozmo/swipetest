import { FormLayout, Separator } from "@/components/atoms";
import { AuthFormHeaderContent } from "@/components/molecules";
import { LoginForm } from "../LoginForm";
import { getTranslations } from "next-intl/server";

export const LoginFormLayout = async () => {
  const t = await getTranslations("LoginForm");
  return (
    <FormLayout>
      <AuthFormHeaderContent
        title={t("login")}
        subtitle={t("register_access")}
      />
      <Separator />
      <LoginForm />
    </FormLayout>
  );
};
