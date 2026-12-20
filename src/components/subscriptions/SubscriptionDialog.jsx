import { useEffect, useRef } from "react";
import ButtonMain from "../ButtonMain";
import FormField from "../FormField";
import NumberFormField from "../NumberFormField";
import SelectorFormField from "../SelectorFormField";

export default function SubscriptionDialog({ item, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="dialog-title"
      onClose={onClose}
      className="m-auto w-[min(28rem,92vw)] rounded-2xl p-6 backdrop:bg-black/40"
    >
      <div className="grid gap-4">
        <h2 id="dialog-title" className="text-xl font-semibold">
          {item.id ? "Editar" : "Adicionar"} assinatura
        </h2>
        <FormField title="Serviço" name="name" defaultValue={item.name} />
        <FormField
          title="Preço (R$)"
          component={NumberFormField}
          name="price"
          defaultValue={item.price}
        />
        <FormField title="Plano" component={SelectorFormField} name="plan" defaultValue={item.plan}>
          <option>Mensal</option>
          <option>Anual</option>
        </FormField>
        <FormField title="Vencimento" type="date" name="due" defaultValue={item.due} />
        <label className="flex items-center gap-2">
          <input type="checkbox" name="active" defaultChecked={item.active ?? true} />
          Assinatura ativa
        </label>
        <div className="flex justify-end gap-3">
          <ButtonMain variant="outlined" onClick={onClose}>Cancelar</ButtonMain>
          <ButtonMain type="button" onClick={onClose}>Salvar</ButtonMain>
        </div>
      </div>
    </dialog>
  );
}
