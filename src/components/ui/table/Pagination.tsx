import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { setPagination } from '@/features/tableSlice';

export function Pagination() {
    const dispatch = useAppDispatch();
    const { pagination } = useAppSelector((state) => state.table);

    // Calculate total number of pages
    const totalPages = Math.ceil(pagination.total / pagination.limit);

    // Function to change page
    const goToPage = (pageNumber: number) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            dispatch(setPagination({ page: pageNumber }));
        }
    };

    // Don't show if there's only one page
    if (totalPages <= 1) return null;

    // Create an array for the page numbers (e.g., [1, 2, 3])
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    return (
        <div className="flex items-center justify-between px-4 py-3 sm:px-6 mt-4">
            {/* Desktop view */}
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                <div>
                    <p className="text-sm text-gray-700">
                        Showing <span className="font-medium">{(pagination.page - 1) * pagination.limit + 1}</span> to{' '}
                        <span className="font-medium">
                            {Math.min(pagination.page * pagination.limit, pagination.total)}
                        </span>{' '}
                        of <span className="font-medium">{pagination.total}</span> results
                    </p>
                </div>
                <div>
                    <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm bg-white">
                        {/* Previous button */}
                        <button
                            onClick={() => goToPage(pagination.page - 1)}
                            disabled={pagination.page === 1}
                            className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>

                        {/* Page numbers */}
                        {pageNumbers.map((num) => (
                            <button
                                key={num}
                                onClick={() => goToPage(num)}
                                className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold border border-gray-300 ${pagination.page === num
                                    ? 'bg-indigo-600 text-white'
                                    : 'text-gray-900 hover:bg-gray-50'
                                    }`}
                            >
                                {num}
                            </button>
                        ))}

                        {/* Next button */}
                        <button
                            onClick={() => goToPage(pagination.page + 1)}
                            disabled={pagination.page === totalPages}
                            className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </nav>
                </div>
            </div>

            {/* Mobile view */}
            <div className="flex flex-1 justify-between sm:hidden mt-2">
                <button
                    onClick={() => goToPage(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                    Previous
                </button>
                <div className="flex items-center text-sm text-gray-700">
                    Page {pagination.page} of {totalPages}
                </div>
                <button
                    onClick={() => goToPage(pagination.page + 1)}
                    disabled={pagination.page === totalPages}
                    className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
}
