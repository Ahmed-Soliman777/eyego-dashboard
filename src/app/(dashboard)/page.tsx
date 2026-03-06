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
import { BarChart3, TrendingUp, Download, FileSpreadsheet, FileText } from 'lucide-react';
import { exportToPDF, exportToExcel } from '@/lib/export';

export default function DashboardPage() {
    const dispatch = useAppDispatch();
    const { user } = useAppSelector((state) => state.auth);
    const { data, loading, filters, sort, pagination } = useAppSelector((state) => state.table);
    const { salesData, revenueData } = useAppSelector((state) => state.chart);

    const handleExportPDF = () => {
        exportToPDF(data, columns, 'users-data');
    };

    const handleExportExcel = () => {
        exportToExcel(data, columns, 'users-data');
    };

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
    }, [dispatch, pagination.page, pagination.limit, filters.search, sort.column, sort.direction]);

    const columns: ColumnDef[] = [
        { header: 'Name', accessorKey: 'name', sortable: true },
        { header: 'Email', accessorKey: 'email', sortable: true },
        { header: 'Role', accessorKey: 'role', sortable: true },
        {
            header: 'Status',
            accessorKey: 'status',
            sortable: true,
            cell: ({ getValue }) => {
                const status = getValue();
                const isActive = status === 'Active';
                return (
                    <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}
                    >
                        {status}
                    </span>
                );
            },
        },
        { header: 'Joined Date', accessorKey: 'createdAt', sortable: true },
    ];

    return (
        <div className="space-y-6 relative">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Welcome back, {user?.name}!
                </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Total Users</h3>
                    <p className="text-3xl font-bold text-gray-900">1,248</p>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Active Sessions</h3>
                    <p className="text-3xl font-bold text-gray-900">42</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard
                    title="Monthly Sales Performance"
                    icon={BarChart3}
                    description="Comparison between actual sales and targets over the last 7 months"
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
                    title="Revenue Trends"
                    icon={TrendingUp}
                    description="Weekly revenue growth analysis"
                >
                    <LineChartComponent
                        data={revenueData}
                        dataKey="revenue"
                        color="#f43f5e"
                    />
                </ChartCard>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 relative">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h2 className="text-lg font-bold text-gray-900 mb-4 md:mb-0">Users Management</h2>

                    <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-center gap-2 mr-2">
                            <button
                                onClick={handleExportPDF}
                                className="inline-flex items-center px-3 py-2 border border-gray-200 shadow-sm text-sm leading-4 font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                                title="Export to PDF"
                            >
                                <FileText className="w-4 h-4 mr-2 text-red-500" />
                                PDF
                            </button>
                            <button
                                onClick={handleExportExcel}
                                className="inline-flex items-center px-3 py-2 border border-gray-200 shadow-sm text-sm leading-4 font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                                title="Export to Excel"
                            >
                                <FileSpreadsheet className="w-4 h-4 mr-2 text-green-600" />
                                Excel
                            </button>
                        </div>
                        <SearchFilter />
                    </div>
                </div>

                <Table>
                    <TableHeader columns={columns} />
                    <tbody className="divide-y divide-gray-100">
                        {loading && data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-500">
                                    <div className="flex flex-col items-center justify-center">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mb-2"></div>
                                        <span>Loading data...</span>
                                    </div>
                                </td>
                            </tr>
                        ) : data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-500">
                                    <div className="flex flex-col items-center justify-center">
                                        <svg className="w-12 h-12 text-gray-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                        </svg>
                                        <p>No results found matching your criteria.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            data.map((item) => (
                                <TableRow key={item.id} data={item} columns={columns} />
                            ))
                        )}
                    </tbody>
                </Table>

                <Pagination />

                {loading && data.length > 0 && (
                    // loading overlay
                    <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-10 rounded-xl pointer-events-none">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    </div>
                )}
            </div>
        </div>
    );
}
