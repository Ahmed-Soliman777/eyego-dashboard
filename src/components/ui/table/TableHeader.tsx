import { ChevronUp, ChevronDown } from 'lucide-react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { setSort } from '@/features/tableSlice';
import { TableHeaderProps } from '@/utils/types';

export function TableHeader({ columns }: TableHeaderProps) {
    const dispatch = useAppDispatch();
    const { sort } = useAppSelector((state) => state.table);

    // Toggle sorting for a column
    const handleSort = (columnName: string) => {
        dispatch(setSort(columnName));
    };

    return (
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-100">
            <tr>
                {columns.map((col) => (
                    <th
                        key={col.accessorKey}
                        className={`px-6 py-4 ${col.sortable ? 'cursor-pointer hover:bg-gray-100' : ''}`}
                        onClick={() => {
                            if (col.sortable) {
                                handleSort(col.accessorKey);
                            }
                        }}
                    >
                        <div className="flex items-center gap-1">
                            <span>{col.header}</span>
                            {/* Show sort icon if column is sortable */}
                            {col.sortable && (
                                <div className="flex flex-col">
                                    <ChevronUp
                                        className={`h-3 w-3 -mb-1 ${sort.column === col.accessorKey && sort.direction === 'asc'
                                            ? 'text-indigo-600' : 'text-gray-300'
                                            }`}
                                    />
                                    <ChevronDown
                                        className={`h-3 w-3 ${sort.column === col.accessorKey && sort.direction === 'desc'
                                            ? 'text-indigo-600' : 'text-gray-300'
                                            }`}
                                    />
                                </div>
                            )}
                        </div>
                    </th>
                ))}
            </tr>
        </thead>
    );
}
