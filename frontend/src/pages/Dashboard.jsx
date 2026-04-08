import { Activity, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatusCard from '../components/StatusCard.jsx';
import useRealtime from '../hooks/useRealtime.js';
import useDevices from '../hooks/useDevices.js';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card.jsx';

export default function Dashboard() {
    const { alerts } = useRealtime(); // establishes websocket and fetches initial data
    const { devices, loading, error, toggleDevice } = useDevices();

    // For demo: Mock chart data showing past 24h consumption
    const mockChartData = Array.from({ length: 24 }).map((_, i) => ({
        time: `${i}:00`,
        amps: Math.random() * 2 + 0.5
    }));

    if (loading && devices.length === 0) {
        return (
            <div className="flex items-center justify-center p-20">
                <Activity className="w-8 h-8 text-primary animate-pulse" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-8 text-center bg-primary/10 rounded-2xl">
                <p className="text-primary font-bold">Error loading dashboard: {error}</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Office Monitoring</h1>
                    <p className="text-neutral-500 mt-1 flex items-center gap-2 font-medium">
                        <Clock className="w-4 h-4" /> Building A, 3rd Floor
                    </p>
                </div>
                <div className="text-sm font-semibold text-neutral-400">
                    Last updated: Live
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {devices.length === 0 ? (
                    <div className="col-span-full p-10 bg-white border border-neutral-200 border-dashed rounded-2xl text-center">
                        <p className="text-neutral-500 font-medium tracking-wide">No devices registered</p>
                    </div>
                ) : (
                    devices.map((device) => (
                        <StatusCard
                            key={device.id}
                            device={device}
                            onToggle={toggleDevice}
                        />
                    ))
                )}
            </div>

            <Card className="mt-8 border-none shadow-lg">
                <CardHeader className="pb-2">
                    <CardTitle>Current Consumption (Last 24h)</CardTitle>
                    <p className="text-sm text-neutral-500 font-medium">Average office load</p>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={mockChartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#a3a3a3' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#a3a3a3' }} dx={-10} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ stroke: '#FF385C', strokeWidth: 1, strokeDasharray: '4 4' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="amps"
                                    stroke="#FF385C"
                                    strokeWidth={3}
                                    dot={false}
                                    activeDot={{ r: 6, fill: '#FF385C', strokeWidth: 0 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
