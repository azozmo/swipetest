import z from "zod";

export const otpSchema = (t: (key: string) => string) =>
  z.object({
    otp: z
      .string()
      .min(4, t("errors.otpInvalid"))
      .max(6, t("errors.otpInvalid")),
  });

export type OtpSchemaType = z.infer<ReturnType<typeof otpSchema>>;
