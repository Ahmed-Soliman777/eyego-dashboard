'use client';
import React from 'react';
import {
    LineChart as RechartsLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { LineChartComponentProps } from '@/utils/types';

// This component renders a Line Chart using the recharts library
const LineChartComponent = ({
    data,
    dataKey,
    xAxisKey = 'name',
    secondDataKey,
    color = '#8b5cf6',
    secondColor = '#f43f5e',
}: LineChartComponentProps) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <RechartsLineChart
                data={data}
                margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                }}
            >
                {/* Background grid lines */}
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />

                {/* Horizontal Axis (labels) */}
                <XAxis
                    dataKey={xAxisKey}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    dy={10}
                />

                {/* Vertical Axis (values) */}
                <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    dx={-10}
                />

                {/* Popover when hovering over the line */}
                <Tooltip
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />

                {/* Chart legend at the bottom */}
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />

                {/* The actual line */}
                <Line
                    type="monotone"
                    dataKey={dataKey}
                    stroke={color}
                    strokeWidth={3}
                    dot={{ r: 4, strokeWidth: 2 }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                />
                {secondDataKey && (
                    <Line
                        type="monotone"
                        dataKey={secondDataKey}
                        stroke={secondColor}
                        strokeWidth={3}
                        dot={{ r: 4, strokeWidth: 2 }}
                        activeDot={{ r: 6, strokeWidth: 0 }}
                    />
                )}
            </RechartsLineChart>
        </ResponsiveContainer>
    );
};

export default LineChartComponent;
