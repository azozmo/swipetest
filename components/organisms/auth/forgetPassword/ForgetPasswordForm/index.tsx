"use client";
import { useForm } from "react-hook-form";
import { useAuthStore } from "@/store";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { FormInput } from "@/components/molecules";
import { Form } from "@/components/ui/form";
import { AuthBtn } from "@/components/atoms";
import {
  forgetPasswordSchema,
  ForgetPasswordSchemaType,
} from "@/schema/forgetPassword.schema";
import { actions } from "@/repositories";

export const ForgetPasswordForm = () => {
  const t = useTranslations("forgetPassword");
  const { setEmail } = useAuthStore();
  const router = useRouter();

  const form = useForm<ForgetPasswordSchemaType>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(forgetPasswordSchema(t)),
  });
  const onSubmit = async (data: ForgetPasswordSchemaType) => {
    try {
      const res = await actions.forgotPasswordAction(data);
      if (!res?.success) {
        toast.error(res?.message);
      } else {
        toast.success(res?.message);
        setEmail(res?.data?.email);
        router.push("/reset-password");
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
          <div className="flex flex-col gap-4">
            <FormInput
              control={form.control}
              name="email"
              label={t("email")}
              placeholder={t("emailPlaceholder")}
              type="email"
              className="text-swipe-gray-100 placeholder:text-swipe-gray-100"
              labelClass="text-swipe-gray-100"
            />
          </div>
          <AuthBtn isSubmitting={isSubmitting}>
            {isSubmitting ? t("submitting") : t("sendCode")}
          </AuthBtn>
        </form>
      </Form>
    </div>
  );
};
