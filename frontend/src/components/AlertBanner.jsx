import { AlertTriangle } from 'lucide-react';

export default function AlertBanner({ message }) {
    if (!message) return null;

    return (
        <div className="bg-warning/10 border-l-4 border-warning text-warning p-4 rounded-r-lg shadow-sm flex items-center animate-in slide-in-from-top-2">
            <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0" />
            <p className="text-sm font-semibold">{message}</p>
        </div>
    );
}
