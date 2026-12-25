import { RiEdit2Line } from "@remixicon/react";
import Icon from "../Icon";
import Text from "../Text";

export default function TableRow({ name, price, billing, situation, onEdit }) {
  const status = situation ? "Ativo" : "Inativo";

  return (
    <tr className="h-18 border-b border-[#ceced4] last:border-0">
      <th scope="row" className="pr-2 pl-3 text-left lg:pl-4">
        <Text variant="label-medium" className="wrap-anywhere lg:text-base">
          {name}
        </Text>
      </th>
      <td className="w-21 whitespace-nowrap lg:w-auto">{price}</td>
      <td className="hidden lg:table-cell">{billing}</td>
      <td className="w-5 lg:w-auto">
        <span
          className="flex items-center justify-center gap-2 lg:justify-start"
          title={status}
        >
          <span
            className={
              situation
                ? "size-2 rounded-full bg-[#1fce00]"
                : "size-2 rounded-full bg-zinc-400"
            }
          />
          <span className="sr-only lg:not-sr-only">{status}</span>
        </span>
      </td>
      <td className="w-12 lg:w-auto">
        <button
          type="button"
          className="flex size-11 cursor-pointer items-center justify-center font-semibold lg:w-auto"
          // aria-label={`Editar ${item.name}`}
          // onClick={() => onEdit(item)}
        >
          <Icon Icon={RiEdit2Line} className="text-[#737382] lg:hidden" />
          <span className="hidden lg:inline">Editar</span>
        </button>
      </td>
    </tr>
  );
}
