import Image from "next/image";
import { RiEdit2Line } from "@remixicon/react";
import Icon from "../Icon";
import Text from "../Text";
import { formatCurrency } from "../../lib/formatCurrency";

export default function TableRow({ item, onEdit }) {
  const status = item.active ? "Ativo" : "Inativo";

  return (
    <tr className="h-18 border-b border-[#ceced4] last:border-0">
      <th scope="row" className="pr-2 pl-3 text-left lg:pl-4">
        <div className="flex items-center gap-2 lg:gap-4">
          {item.logo ? (
            <Image
              src={item.logo}
              alt=""
              width={40}
              height={40}
              className="size-8 shrink-0 rounded-xl object-cover lg:size-10"
            />
          ) : (
            <span
              aria-hidden="true"
              className="size-8 shrink-0 rounded-xl bg-[#d9d9d9] lg:size-10"
            />
          )}
          <Text variant="label-medium" className="wrap-anywhere lg:text-base">
            {item.name}
          </Text>
        </div>
      </th>
      <td className="w-21 whitespace-nowrap lg:w-auto">
        {formatCurrency(item.price)}
      </td>
      <td className="hidden lg:table-cell">{item.billing}</td>
      <td className="hidden lg:table-cell">
        <time dateTime={item.due}>{item.renewalDate}</time>
      </td>
      <td className="w-5 lg:w-auto">
        <span
          className="flex items-center justify-center gap-2 lg:justify-start"
          title={status}
        >
          <span
            className={
              item.active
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
          aria-label={`Editar ${item.name}`}
          onClick={() => onEdit(item)}
        >
          <Icon Icon={RiEdit2Line} className="text-[#737382] lg:hidden" />
          <span className="hidden lg:inline">Editar</span>
        </button>
      </td>
    </tr>
  );
}
