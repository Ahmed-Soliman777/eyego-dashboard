import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { setSearchFilter } from '@/features/tableSlice';

export function SearchFilter() {
    const dispatch = useAppDispatch();
    const [inputValue, setInputValue] = useState('');

    // This effect handles the search with a small delay (debounce)
    // so we don't fetch data on every single keystroke.
    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch(setSearchFilter(inputValue));
        }, 300);

        // cleanup function to clear the timer
        return () => {
            clearTimeout(timer);
        };
    }, [inputValue, dispatch]);

    return (
        <div className="relative mb-4 w-full md:w-64">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="w-4 h-4 text-gray-400" />
            </div>
            <input
                type="text"
                className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg block w-full pl-10 p-2.5"
                placeholder="Search..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />
        </div>
    );
}
