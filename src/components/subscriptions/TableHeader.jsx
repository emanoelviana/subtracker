import { RiAddLine } from "@remixicon/react";
import Icon from "../Icon";

export default function TableHeader({ onAdd }) {
  return (
    <div className="flex items-center justify-between">
      <h2 id="subscriptions-title" className="text-xl leading-7 md:text-2xl">
        Assinaturas
      </h2>
      <button
        type="button"
        className="flex cursor-pointer items-center justify-center gap-2 font-semibold max-md:fixed max-md:right-4 max-md:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:z-10 max-md:size-14 max-md:rounded-full max-md:bg-black max-md:text-white max-md:shadow-lg md:min-h-8 md:text-2xl"
        onClick={onAdd}
        aria-label="Adicionar assinatura"
      >
        <span className="hidden md:inline">Adicionar assinatura</span>
        <Icon Icon={RiAddLine} />
      </button>
    </div>
  );
}
