"use client";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { FormOtpInput } from "@/components/molecules";
import { Form } from "@/components/ui/form";
import { OtpSchemaType, otpSchema } from "@/schema";
import { AuthBtn } from "@/components/atoms";
import { actions } from "@/repositories";
import { useAuthStore } from "@/store";
import { useCallback, useEffect, useState } from "react";

export const OtpForm = () => {
  const t = useTranslations("OtpForm");
  const router = useRouter();
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const { email, clearEmail } = useAuthStore();

  const form = useForm<OtpSchemaType>({
    defaultValues: {
      otp: "",
    },
    resolver: zodResolver(otpSchema(t)),
  });
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);
  const onSubmit = async (data: OtpSchemaType) => {
    try {
      if (!email) {
        toast.error(t(""));
      }
      const submittedData = {
        otp: data?.otp,
        email,
      };
      const res = await actions.verifyOtpAction(submittedData);
      if (!res?.success) {
        toast.error(res?.message);
        return;
      } else {
        toast.success(res?.message);
        clearEmail();
        router.push("/sign-in");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };
  const handleResendOtp = useCallback(async () => {
    if (!email) {
      toast.error(t("emailRequired"));
      return;
    }

    if (!canResend) {
      return;
    }

    try {
      const res = await actions.resendOtpAction({ email });
      if (!res?.success) {
        toast.error(res?.message || t("resendFailed"));
      } else {
        toast.success(res?.message);
        // Reset countdown
        setCountdown(30);
        setCanResend(false);
      }
    } catch (error) {
      console.log(error);
      toast.error(t("somethingWentWrong"));
    }
  }, [email, canResend, t]);
  useEffect(() => {
    if (countdown === 0 && canResend) {
      handleResendOtp();
    }
  }, [countdown, canResend, handleResendOtp]);

  const isSubmitting = form.formState.isSubmitting;
  return (
    <div className="flex flex-col gap-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4">
            <FormOtpInput
              control={form.control}
              name="otp"
              label={""}
              description={""}
              length={6}
              separatorIndex={3}
              required
            />
          </div>
          <AuthBtn isSubmitting={isSubmitting}>
            {isSubmitting ? t("submitting") : t("verify")}
          </AuthBtn>
        </form>
      </Form>
      <div className="flex items-center justify-center text-base font-medium gap-2">
        <p className=" text-swipe-gray-200 text-center">{t("resend")}</p>
        <p className="text-swipe-pink-light-100">(0:{countdown})</p>
      </div>
    </div>
  );
};
