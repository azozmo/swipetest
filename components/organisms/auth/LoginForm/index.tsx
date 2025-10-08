"use client";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { AuthFormFooter, FormInput } from "@/components/molecules";
import { Form } from "@/components/ui/form";
import { loginSchema, LoginSchemaType } from "@/schema";
import { AuthBtn } from "@/components/atoms";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";

export const LoginForm = () => {
  const t = useTranslations("LoginForm");
  const locale = useLocale();
  const router = useRouter();
  const form = useForm<LoginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema(t)),
  });
  const onSubmit = async (data: LoginSchemaType) => {
    try {
      const result = await signIn("credentials", {
        redirect: false,
        email: data.email,
        password: data.password,
      });
      if (result?.error && !result?.ok) {
        toast.error(t("errorLogin"));
        return;
      } else {
        console.log("result");
        toast.success(t("loginSuccess"));
        router.push("/profile");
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
              className=" text-swipe-gray-100 placeholder:text-swipe-gray-100"
            />
            <Link
              href={"/forget-password"}
              className={cn(
                "flex text-sm font-medium text-swipe-gray-300",
                locale === "ar" ? "justify-end" : "justify-start"
              )}
            >
              {t("forgetPassword")}
            </Link>
          </div>
          <AuthBtn isSubmitting={isSubmitting}>
            {isSubmitting ? t("submitting") : t("login")}
          </AuthBtn>
        </form>
      </Form>
      <AuthFormFooter
        content={t("noAccount")}
        linkContent={t("createAccount")}
        link={`/sign-up`}
      />
    </div>
  );
};
