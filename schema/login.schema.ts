import z from "zod";

export const loginSchema = (t: (key: string) => string) =>
  z.object({
    email: z.email(t("errors.emailInvalid")),
    password: z.string().min(8, t("errors.passwordMin")),
  });
export type LoginSchemaType = z.infer<ReturnType<typeof loginSchema>>;
