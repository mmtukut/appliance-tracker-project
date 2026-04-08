import { Play } from 'lucide-react';

export default function Analytics() {
    return (
        <div className="space-y-6 animate-in fade-in flex flex-col items-center justify-center min-h-[50vh]">
            <div className="p-4 bg-primary/10 rounded-full text-primary mb-4">
                <Play className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Analytics</h1>
            <p className="text-neutral-500 text-center max-w-md">
                Detailed power consumption patterns and predictive maintenance insights will be available here soon.
            </p>
        </div>
    );
}
