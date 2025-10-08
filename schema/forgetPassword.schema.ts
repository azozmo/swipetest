import z from "zod";

export const forgetPasswordSchema = (t: (key: string) => string) =>
  z.object({
    email: z.email(t("errors.emailInvalid")),
  });
export type ForgetPasswordSchemaType = z.infer<
  ReturnType<typeof forgetPasswordSchema>
>;
