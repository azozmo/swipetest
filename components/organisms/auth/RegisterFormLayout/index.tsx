import { AuthFormHeaderContent } from "@/components/molecules";
import { RegisterForm } from "../RegisterForm";
import { FormLayout, Separator } from "@/components/atoms";
import { getTranslations } from "next-intl/server";

export const RegisterFormLayout = async () => {
  const t = await getTranslations("RegisterForm");
  return (
    <FormLayout>
      <AuthFormHeaderContent
        title={t("createAccount")}
        subtitle={t("register_access")}
      />
      <Separator />
      <RegisterForm />
    </FormLayout>
  );
};
