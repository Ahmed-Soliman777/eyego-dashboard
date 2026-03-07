'use client';
import React from 'react';
import {
    BarChart as RechartsBarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { BarChartComponentProps } from '@/utils/types';

// This component renders a Bar Chart using the recharts library
const BarChartComponent = ({
    data,
    dataKey,
    xAxisKey = 'name',
    secondDataKey,
    color = '#3b82f6',
    secondColor = '#10b981',
}: BarChartComponentProps) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <RechartsBarChart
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

                {/* Popover when hovering over bars */}
                <Tooltip
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ fill: 'rgba(226, 232, 240, 0.4)' }}
                />

                {/* Chart legend at the bottom */}
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />

                {/* The actual bars */}
                <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} barSize={secondDataKey ? 20 : 40} />
                {secondDataKey && (
                    <Bar dataKey={secondDataKey} fill={secondColor} radius={[4, 4, 0, 0]} barSize={20} />
                )}
            </RechartsBarChart>
        </ResponsiveContainer>
    );
};

export default BarChartComponent;
