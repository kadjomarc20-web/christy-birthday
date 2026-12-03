import { z } from "zod";

export const inviteSchema = z.object({
  name: z.string().trim().min(1, "Il manque ton prénom 🙈"),
  date: z.string().min(1, "Choisis le jour."),
  time: z.string().min(1, "À quelle heure je passe ?"),
  place: z.string().trim().min(1, "Dis-moi où passer te prendre."),
  moods: z.array(z.string()),
  note: z.string().trim().max(300, "300 caractères maximum."),
});

export type InviteValues = z.infer<typeof inviteSchema>;
