import React from 'react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { setSort } from '@/features/tableSlice';
import { TableHeaderProps } from '@/utils/types';

export function TableHeader({ columns }: TableHeaderProps) {
    const dispatch = useAppDispatch();
    const { sort } = useAppSelector((state) => state.table);

    const handleSort = (key: string) => {
        dispatch(setSort(key));
    };

    return (
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-100">
            <tr>
                {columns.map((col) => (
                    <th
                        key={col.accessorKey}
                        scope="col"
                        className={`px-6 py-4 ${col.sortable ? 'cursor-pointer select-none hover:bg-gray-100 transition-colors' : ''}`}
                        onClick={() => col.sortable && handleSort(col.accessorKey)}
                    >
                        <div className="flex items-center space-x-1">
                            <span>{col.header}</span>
                            {col.sortable && (
                                <span className="flex flex-col text-[10px] leading-none text-gray-400 ml-1">
                                    <span className={sort.column === col.accessorKey && sort.direction === 'asc' ? 'text-gray-900 font-extrabold' : ''}>▲</span>
                                    <span className={sort.column === col.accessorKey && sort.direction === 'desc' ? 'text-gray-900 font-extrabold' : ''}>▼</span>
                                </span>
                            )}
                        </div>
                    </th>
                ))}
            </tr>
        </thead>
    );
}
