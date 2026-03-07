import { ChartCardProps } from '@/utils/types';

// This is a simple card component to hold our charts
export default function ChartCard({ title, icon: Icon, children, description }: ChartCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col h-full">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    {/* If an icon is passed, show it here */}
                    {Icon && <Icon className="w-5 h-5 text-gray-500" />}
                    <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
                </div>
            </div>

            {/* If there is a description, show it here */}
            {description && (
                <p className="text-sm text-gray-500 mb-6">{description}</p>
            )}

            {/* This is where the actual chart goes */}
            <div className="flex-1 min-h-[300px] w-full mt-4">
                {children}
            </div>
        </div>
    );
}
