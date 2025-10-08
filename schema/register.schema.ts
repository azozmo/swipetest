import z from "zod";

export const registerSchema = (t: (key: string) => string) =>
  z.object({
    name: z.string().min(2, t("errors.nameMin")),
    email: z.email(t("errors.emailInvalid")),
    password: z.string().min(8, t("errors.passwordMin")),
    phone: z.string().min(10, t("errors.phoneMin")),
    role: z.string().refine((val) => ["admin", "user"].includes(val), {
      message: t("errors.roleRequired"),
    }),
    status: z
      .string()
      .refine((val) => ["pending", "inactive", "active"].includes(val), {
        message: t("errors.statusRequired"),
      }),
  });
export type RegisterSchemaType = z.infer<ReturnType<typeof registerSchema>>;
