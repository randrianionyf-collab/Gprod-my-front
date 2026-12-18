import { z } from "zod";

export const LoginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "L'adresse email est obligatoire.")
    .email("Veuillez saisir une adresse email valide."),
  password: z.string().min(1, "Le mot de passe est obligatoire."),
});

export type LoginInput = z.infer<typeof LoginSchema>;