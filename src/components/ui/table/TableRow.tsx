import { TableRowProps } from '@/utils/types';

export function TableRow({ data, columns }: TableRowProps) {
    return (
        <tr className="bg-white border-b border-gray-50 hover:bg-gray-50 transition-colors">
            {columns.map((col, index) => {
                const isFirst = index === 0;
                const value = data[col.accessorKey];

                return (
                    <td
                        key={col.accessorKey}
                        className={`px-6 py-4 ${isFirst ? 'font-medium text-gray-900 whitespace-nowrap' : ''}`}
                    >
                        {col.cell
                            ? col.cell({ getValue: () => value, row: data })
                            : value}
                    </td>
                );
            })}
        </tr>
    );
}
