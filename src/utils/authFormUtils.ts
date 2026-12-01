import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";
import { z, type ZodType } from "zod";

export const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export type SignInFormValues = z.infer<typeof signInSchema>;

export const SIGN_IN_DEFAULT_VALUES: SignInFormValues = {
  email: "",
  password: "",
};

export const signUpSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .min(2, "Full name must be at least 2 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export type SignUpFormValues = z.infer<typeof signUpSchema>;

export const SIGN_UP_DEFAULT_VALUES: SignUpFormValues = {
  fullName: "",
  email: "",
  password: "",
};

function createSchemaResolver<TFieldValues extends FieldValues>(
  schema: ZodType<TFieldValues>
): Resolver<TFieldValues> {
  return async (values) => {
    const parsed = schema.safeParse(values);

    if (parsed.success) {
      return {
        values: parsed.data,
        errors: {},
      };
    }

    const fieldErrors: Partial<
      Record<keyof TFieldValues, { type: string; message: string }>
    > = {};

    for (const issue of parsed.error.issues) {
      const rawKey = issue.path[0];
      if (typeof rawKey === "string") {
        const key = rawKey as keyof TFieldValues;
        if (!fieldErrors[key]) {
          fieldErrors[key] = {
            type: issue.code,
            message: issue.message,
          };
        }
      }
    }

    return {
      values: {},
      errors: fieldErrors as FieldErrors<TFieldValues>,
    };
  };
}

export const signInResolver: Resolver<SignInFormValues> =
  createSchemaResolver(signInSchema);

export const signUpResolver: Resolver<SignUpFormValues> =
  createSchemaResolver(signUpSchema);

export function getAuthErrorMessage(
  err: unknown,
  fallback = "Authentication failed. Please try again."
): string {
  if (err instanceof Error && err.message.trim().length > 0) {
    return err.message;
  }
  return fallback;
}