const labels = {
  acoes: 'Ações',
};

export default function CrudTable({ columns, rows, onEdit, onDelete, emptyText }) {
  return (
    <div className="bg-white border border-gray-200 rounded-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-surface text-left text-xs text-gray-600">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-4 py-3 font-semibold">{column.label}</th>
              ))}
              <th className="px-4 py-3 font-semibold text-right">{labels.acoes}</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-gray-500 text-center" colSpan={columns.length + 1}>
                  {emptyText || 'Nenhum registro encontrado.'}
                </td>
              </tr>
            ) : rows.map((row) => (
              <tr key={row.id} className="border-t border-gray-100">
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3 text-gray-700">
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => onEdit(row)} className="border border-gray-200 rounded-md px-3 py-1 text-xs text-navy">Editar</button>
                    <button onClick={() => onDelete(row.id)} className="border border-red-200 bg-red-50 rounded-md px-3 py-1 text-xs text-red-700">Excluir</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


