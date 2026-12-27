import { useEffect, useRef } from "react";
import ButtonMain from "../ButtonMain";
import FormField from "../FormField";
import NumberFormField from "../NumberFormField";
import SelectorFormField from "../SelectorFormField";
import { zodResolver } from "@hookform/resolvers/zod";
import { subscriptionSchema } from "../../lib/subscriptionSchema";
import { useForm } from "react-hook-form";
import { saveSubscription } from "../../actions/saveSubscription";

export default function SubscriptionDialog({ item, onClose }) {
  const dialog = useRef(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(subscriptionSchema), // quem confere é o Zod
    defaultValues: {
      name: item.name ?? "",
      price: item.price / 100 ?? "",
      billing: item.billing ?? "Mensal",
      renewalDate: item.renewalDate ?? "",
      active: item.active ?? true,
    },
  });

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  async function salvar(dados) {
    const result = await saveSubscription(dados, item.id);
    if (result.error) return setError("root", { message: result.error });
    onClose();
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="dialog-title"
      onClose={onClose}
      className="m-auto w-[min(28rem,92vw)] rounded-2xl p-6 backdrop:bg-black/40"
    >
      <form onSubmit={handleSubmit(salvar)} noValidate className="grid gap-4">
        <h2 id="dialog-title" className="text-xl font-semibold">
          {item.id ? "Editar" : "Adicionar"} assinatura
        </h2>
        <FormField
          title="Serviço"
          error={errors.name?.message}
          {...register("name")}
        />
        <FormField
          title="Preço (R$)"
          component={NumberFormField}
          step="0.01"
          error={errors.price?.message}
          {...register("price", { valueAsNumber: true })}
        />
        <FormField
          title="Plano"
          component={SelectorFormField}
          error={errors.billing?.message}
          {...register("billing")}
        >
          <option>Mensal</option>
          <option>Anual</option>
        </FormField>
        <FormField
          title="Vencimento"
          type="date"
          error={errors.renewalDate?.message}
          {...register("renewalDate")}
        />
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register("active")} />
          Assinatura ativa
        </label>
        {errors.root && (
          <p role="alert" className="text-sm text-red-700">
            {errors.root.message}
          </p>
        )}
        <div className="flex justify-end gap-3">
          <ButtonMain variant="outlined" onClick={onClose}>
            Cancelar
          </ButtonMain>
          <ButtonMain type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Salvando..." : "Salvar"}
          </ButtonMain>
        </div>
      </form>
    </dialog>
  );
}
