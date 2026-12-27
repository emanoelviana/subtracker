import { z } from "zod";

export const subscriptionSchema = z.object({
  name: z
    .string("Informe o nome do serviço.")
    .trim()
    .min(1, "Informe o nome do serviço."),
  price: z
    .number("Informe o preço.")
    .positive("O preço precisa ser maior que zero."),
  billing: z.enum(["Mensal", "Anual"], "Escolha o plano."),
  renewalDate: z.literal("").or(z.iso.date("Informe uma data válida.")),
  active: z.boolean(),
});
