import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card.jsx';
import AlertBanner from '../components/AlertBanner.jsx';
import useRealtime from '../hooks/useRealtime.js';

export default function Alerts() {
    const { alerts } = useRealtime();

    return (
        <div className="space-y-6 animate-in fade-in">
            <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Maintenance Alerts</h1>
            <p className="text-neutral-500">History of all faults and system events.</p>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Alerts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {alerts.length === 0 ? (
                        <p className="text-neutral-400 text-sm">No recent alerts.</p>
                    ) : (
                        alerts.map((alert, i) => (
                            <AlertBanner key={i} message={alert.message} />
                        ))
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
