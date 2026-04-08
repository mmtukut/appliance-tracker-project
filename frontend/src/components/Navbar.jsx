import { Link, useNavigate } from 'react-router-dom';
import { Home, Settings, Bell, LogOut, Activity } from 'lucide-react';
import { Button } from './ui/Button.jsx';

export default function Navbar() {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="bg-white border-b border-neutral-100 px-8 py-5 flex items-center justify-between sticky top-0 z-50">
            <div className="flex items-center gap-2 text-primary font-bold text-xl">
                <Activity className="w-6 h-6" />
                <span>Appliance Tracker</span>
            </div>

            <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-neutral-600">
                <Link to="/dashboard" className="hover:text-primary transition-colors flex items-center gap-2">
                    <Home className="w-4 h-4" /> Dashboard
                </Link>
                <Link to="/devices" className="hover:text-primary transition-colors">Devices</Link>
                <Link to="/analytics" className="hover:text-primary transition-colors">Analytics</Link>
            </div>

            <div className="flex items-center space-x-4">
                <Link to="/alerts">
                    <Button variant="ghost" size="icon" className="relative group">
                        <Bell className="w-5 h-5 group-hover:text-warning transition-colors" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
                    </Button>
                </Link>
                <Button variant="ghost" size="icon">
                    <Settings className="w-5 h-5" />
                </Button>
                <div className="w-px h-6 bg-neutral-200 mx-2" />
                <Button variant="outline" onClick={handleLogout} className="gap-2">
                    <LogOut className="w-4 h-4" /> Logout
                </Button>
            </div>
        </nav>
    );
}
