import z from "zod";

export const userSchema = (t: (key: string) => string) =>
  z.object({
    name: z.string().min(2, t("errors.nameMin")),
    email: z.email(t("errors.emailInvalid")),
    phone: z.string().min(10, t("errors.phoneMin")),
    role: z
      .string()
      .refine((val) => ["Admin", "user"].includes(val), {
        message: t("errors.roleRequired"),
      })
      .optional(),
    status: z
      .string()
      .refine((val) => ["pending", "inactive", "active"].includes(val), {
        message: t("errors.statusRequired"),
      })
      .optional(),
  });
export type UserSchemaType = z.infer<ReturnType<typeof userSchema>>;
