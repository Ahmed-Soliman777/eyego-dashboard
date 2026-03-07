'use client';
import { useEffect } from 'react';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { fetchTableData } from '@/features/tableSlice';
import {
    Table,
    TableHeader,
    TableRow,
    Pagination,
    SearchFilter
} from '@/components/ui/table';
import { ColumnDef } from '@/utils/types';
import ChartCard from '@/components/charts/ChartCard';
import BarChartComponent from '@/components/charts/BarChartComponent';
import LineChartComponent from '@/components/charts/LineChartComponent';
import {
    BarChart3,
    TrendingUp,
    Download,
    FileSpreadsheet,
    FileText,
    SearchX,
    Loader2
} from 'lucide-react';
import { exportToPDF, exportToExcel } from '@/lib/export';

export default function DashboardPage() {
    const dispatch = useAppDispatch();

    // Get data from Redux store
    const { user } = useAppSelector((state) => state.auth);
    const { data, loading, filters, sort, pagination } = useAppSelector((state) => state.table);
    const { salesData, revenueData } = useAppSelector((state) => state.chart);

    // Export functions
    const handePdfExport = () => {
        exportToPDF(data, columns, 'users-data');
    };

    const handleExcelExport = () => {
        exportToExcel(data, columns, 'users-data');
    };

    // Fetch data whenever page, search, or sort changes
    useEffect(() => {
        dispatch(
            fetchTableData({
                page: pagination.page,
                limit: pagination.limit,
                search: filters.search,
                sortBy: sort.column,
                sortDir: sort.direction,
            })
        );
    }, [dispatch, pagination.page, filters.search, sort.column, sort.direction]);

    // Define columns for the table
    const columns: ColumnDef[] = [
        { header: 'Name', accessorKey: 'name', sortable: true },
        { header: 'Email', accessorKey: 'email', sortable: true },
        { header: 'Role', accessorKey: 'role', sortable: true },
        {
            header: 'Status',
            accessorKey: 'status',
            sortable: true,
            cell: ({ getValue }) => {
                const statusValue = getValue();
                const isStatusActive = statusValue === 'Active';
                return (
                    <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${isStatusActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}
                    >
                        {statusValue}
                    </span>
                );
            },
        },
        { header: 'Joined Date', accessorKey: 'createdAt', sortable: true },
    ];

    return (
        <div className="space-y-6">
            {/* Top Greeting */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h1 className="text-2xl font-bold text-gray-900">
                    Welcome back, {user?.name}!
                </h1>
                <p className="text-gray-500 mt-1">Here is what's happening with your dashboard today.</p>
            </div>

            {/* Top Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Total Users</h3>
                    <p className="text-3xl font-bold text-gray-800 mt-2">1,248</p>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Active Sessions</h3>
                    <p className="text-3xl font-bold text-gray-800 mt-2">42</p>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard
                    title="Sales Growth"
                    icon={BarChart3}
                    description="Our sales performance compared to monthly targets"
                >
                    <BarChartComponent
                        data={salesData}
                        dataKey="sales"
                        secondDataKey="target"
                        color="#6366f1"
                        secondColor="#e2e8f0"
                    />
                </ChartCard>

                <ChartCard
                    title="Revenue growth"
                    icon={TrendingUp}
                    description="See how our revenue is growing every week"
                >
                    <LineChartComponent
                        data={revenueData}
                        dataKey="revenue"
                        color="#f43f5e"
                    />
                </ChartCard>
            </div>

            {/* Main Data Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                    <h2 className="text-lg font-bold text-gray-800 mb-4 md:mb-0">User List</h2>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2">
                            {/* Export to PDF Button */}
                            <button
                                onClick={handePdfExport}
                                className="flex items-center px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
                            >
                                <FileText className="w-4 h-4 mr-2 text-red-500" />
                                Export PDF
                            </button>
                            {/* Export to Excel Button */}
                            <button
                                onClick={handleExcelExport}
                                className="flex items-center px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
                            >
                                <FileSpreadsheet className="w-4 h-4 mr-2 text-green-600" />
                                Export Excel
                            </button>
                        </div>
                        {/* Search Input Filter */}
                        <SearchFilter />
                    </div>
                </div>

                <div className="relative">
                    <Table>
                        <TableHeader columns={columns} />
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {/* Loading State */}
                            {loading && data.length === 0 ? (
                                <tr>
                                    <td colSpan={columns.length} className="px-6 py-20 text-center">
                                        <Loader2 className="h-8 w-8 animate-spin mx-auto text-indigo-600 mb-2" />
                                        <p className="text-gray-500">Loading your data...</p>
                                    </td>
                                </tr>
                            ) : data.length === 0 ? (
                                /* No results found state */
                                <tr>
                                    <td colSpan={columns.length} className="px-6 py-20 text-center text-gray-500">
                                        <SearchX className="h-10 w-10 mx-auto text-gray-300 mb-2" />
                                        <p>We couldn't find any results for your search.</p>
                                    </td>
                                </tr>
                            ) : (
                                /* Render data rows */
                                data.map((item) => (
                                    <TableRow key={item.id} data={item} columns={columns} />
                                ))
                            )}
                        </tbody>
                    </Table>

                    <Pagination />

                    {/* Semi-transparent loading overlay when refreshing data */}
                    {loading && data.length > 0 && (
                        <div className="absolute inset-0 bg-white bg-opacity-50 flex items-center justify-center z-10 transition-opacity">
                            <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
