import z from "zod";

export const resetPasswordSchema = (t: (key: string) => string) =>
  z
    .object({
      password: z.string().min(8, t("errors.passwordMin")),
      confirmPassword: z.string().min(8, t("errors.passwordMin")),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("errors.passwordsMatch"),
      path: ["confirmPassword"],
    });
export type ResetPasswordSchemaType = z.infer<
  ReturnType<typeof resetPasswordSchema>
>;

export const changePasswordSchema = (t: (key: string) => string) =>
  z.object({
    oldPassword: z.string().min(8, t("errors.passwordMin")),
    newPassword: z.string().min(8, t("errors.passwordMin")),
  });
export type ChangePasswordSchemaType = z.infer<
  ReturnType<typeof changePasswordSchema>
>;
