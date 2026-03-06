import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { ColumnDef, TableRowData } from '@/utils/types';

export const exportToPDF = (
    data: TableRowData[],
    columns: ColumnDef[],
    filename: string = 'export'
) => {
    const doc = new jsPDF();

    const headers = columns.map(col => col.header);
    const rows = data.map(item =>
        columns.map(col => item[col.accessorKey])
    );

    doc.setFontSize(18);
    doc.text('Data Export', 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);

    autoTable(doc, {
        head: [headers],
        body: rows,
        startY: 30,
        theme: 'grid',
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [79, 70, 229], textColor: 255 },
    });

    doc.save(`${filename}.pdf`);
};

export const exportToExcel = (
    data: TableRowData[],
    columns: ColumnDef[],
    filename: string = 'export'
) => {

    const worksheetData = data.map(item => {
        const row: Record<string, string> = {};
        columns.forEach(col => {
            row[col.header] = item[col.accessorKey];
        });
        return row;
    });
    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');

    XLSX.writeFile(workbook, `${filename}.xlsx`);
};
