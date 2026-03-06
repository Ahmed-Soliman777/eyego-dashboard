import { LucideIcon } from "lucide-react";

export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    loading?: boolean;
    error?: string | null;
}

export interface AuthResponse {
    user: User;
    token: string;
}

export interface TableRowData {
    [key: string]: string;
}

export interface TableState {
    data: TableRowData[];
    loading: boolean;
    filters: Record<string, string>;
    sort: {
        column: string | null;
        direction: 'asc' | 'desc';
    };
    pagination: {
        page: number;
        limit: number;
        total: number;
    };
}

export interface ColumnDef {
    header: string;
    accessorKey: string;
    sortable?: boolean;
    cell?: (info: {
        getValue: () => string;
        row: TableRowData
    }) => React.ReactNode;
}

export interface TableHeaderProps {
    columns: ColumnDef[];
}

export interface TableRowProps {
    data: TableRowData;
    columns: ColumnDef[];
}

export interface FetchTableParams {
    page: number;
    limit: number;
    search?: string;
    sortBy?: string | null;
    sortDir?: 'asc' | 'desc';
}

export interface UiState {
    sidebarOpen: boolean;
}

export interface ChartDataPoint {
    name: string;
    [key: string]: string | number;
}

export interface ChartState {
    salesData: ChartDataPoint[];
    revenueData: ChartDataPoint[];
    loading: boolean;
}

export interface LineChartComponentProps {
    data: ChartDataPoint[];
    dataKey: string;
    xAxisKey?: string;
    secondDataKey?: string;
    color?: string;
    secondColor?: string;
}

export interface BarChartComponentProps {
    data: ChartDataPoint[];
    dataKey: string;
    xAxisKey?: string;
    secondDataKey?: string;
    color?: string;
    secondColor?: string;
}

export interface ChartCardProps {
    title: string;
    icon?: LucideIcon;
    children: React.ReactNode;
    description?: string;
}