import useDevices from '../hooks/useDevices.js';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Plus } from 'lucide-react';

export default function Devices() {
    const { devices, loading } = useDevices();

    return (
        <div className="space-y-6 animate-in fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Device Management</h1>
                    <p className="text-neutral-500">Configure your ESP32 boards and connected appliances.</p>
                </div>
                <Button className="gap-2">
                    <Plus className="w-4 h-4" /> Add Device
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Registered Devices</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <p className="text-neutral-500 text-sm">Loading devices...</p>
                    ) : devices.length === 0 ? (
                        <p className="text-neutral-500 text-sm">No devices found.</p>
                    ) : (
                        <div className="divide-y divide-neutral-100">
                            {devices.map(device => (
                                <div key={device.id} className="py-4 flex items-center justify-between">
                                    <div>
                                        <h4 className="font-semibold text-neutral-900">{device.name}</h4>
                                        <p className="text-xs text-neutral-500 mt-1 uppercase tracking-wider">
                                            ESP ID: <span className="text-neutral-700 font-mono">{device.esp32_id}</span> • CH {device.channel}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm">Edit</Button>
                                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">Remove</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
