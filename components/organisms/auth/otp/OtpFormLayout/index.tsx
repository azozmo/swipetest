import { FormLayout, Separator } from "@/components/atoms";
import { AuthFormHeaderContent } from "@/components/molecules";
import { OtpForm } from "../OtpForm";
import { getTranslations } from "next-intl/server";

export const OtpFormLayout = async () => {
  const t = await getTranslations("OtpForm");
  return (
    <FormLayout>
      <AuthFormHeaderContent
        title={t("check_security")}
        subtitle={t("enter_code")}
      />
      <Separator />
      <OtpForm />
    </FormLayout>
  );
};
