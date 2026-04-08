import { AlertTriangle } from 'lucide-react';
import { Card, CardContent } from './ui/Card.jsx';
import { Button } from './ui/Button.jsx';

export default function StatusCard({ device, onToggle }) {
    const statusColors = {
        GREEN: 'bg-success',
        RED: 'bg-neutral-400',
        YELLOW: 'bg-warning'
    };

    const isPulsing = device.status === 'YELLOW';
    const isHealthy = device.status === 'GREEN';
    const isOff = device.status === 'RED';

    return (
        <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
            <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 to-neutral-600">
                        {device.name}
                    </h3>
                    <div className="flex items-center gap-2">
                        <div className={`w-3.5 h-3.5 rounded-full ${statusColors[device.status]} ${isPulsing ? 'animate-pulse-slow' : ''} shadow-sm`} />
                        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                            {device.status}
                        </span>
                    </div>
                </div>

                <div className="mb-4">
                    <p className="text-4xl font-black tracking-tighter text-neutral-900">
                        {Number(device.last_current).toFixed(2)}
                        <span className="text-lg font-medium text-neutral-400 ml-1">A</span>
                    </p>
                    <p className="text-sm text-neutral-500 font-medium mt-1 uppercase tracking-wide">
                        {device.location || 'Unknown Location'}
                    </p>
                </div>

                {device.status === 'YELLOW' && (
                    <div className="mb-4 flex items-center justify-center p-3 rounded-lg bg-warning/10 text-warning border border-warning/20">
                        <AlertTriangle className="w-5 h-5 mr-2" />
                        <span className="font-semibold text-sm">Maintenance Required</span>
                    </div>
                )}

                <Button
                    variant={device.relay_state ? 'outline' : 'default'}
                    className="w-full h-12 text-base font-semibold shadow-sm mt-2"
                    onClick={() => onToggle(device.id, !!device.relay_state)}
                >
                    {device.relay_state ? 'Turn OFF' : 'Turn ON'}
                </Button>
            </CardContent>
        </Card>
    );
}
