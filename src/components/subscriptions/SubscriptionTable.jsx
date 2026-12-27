import TableRow from "./TableRow";

const columns = ["Serviço", "Preço", "Plano", "Vencimento", "Status", "Ações"];

export default function SubscriptionTable({ items, onEdit }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#dedee5] bg-white">
      <table
        aria-labelledby="subscriptions-title"
        className="w-full table-auto text-left text-sm lg:table-fixed lg:text-base"
      >
        <thead className="hidden lg:table-header-group">
          <tr className="h-16 border-b border-[#ceced4] text-[#737382]">
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="w-[13.55%] font-normal first:w-auto first:pl-4"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <TableRow key={item.id} item={item} onEdit={onEdit} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
