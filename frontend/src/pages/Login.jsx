import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { Button } from '../components/ui/Button.jsx';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card.jsx';
import { Activity } from 'lucide-react';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/auth/login', { username, password });
            if (response.success) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err?.error?.message || 'Login failed. Provide correct credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center p-4">
            <div className="mb-8 flex items-center gap-2 text-primary">
                <Activity className="w-10 h-10" />
                <h1 className="text-3xl font-black">Appliance Tracker</h1>
            </div>

            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-2xl text-center">Welcome Back</CardTitle>
                    <p className="text-center text-neutral-500 text-sm mt-2">Sign in to monitor your office appliances</p>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                        {error && (
                            <div className="bg-primary/10 text-primary p-3 rounded-lg text-sm text-center font-medium">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-neutral-700">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full h-12 bg-neutral-50 border border-neutral-200 rounded-lg px-4 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                                placeholder="Enter your username"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-neutral-700">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full h-12 bg-neutral-50 border border-neutral-200 rounded-lg px-4 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        <Button type="submit" className="w-full h-12 text-base font-semibold mt-4" disabled={loading}>
                            {loading ? 'Signing in...' : 'Sign In'}
                        </Button>

                        <p className="text-center text-xs text-neutral-400 mt-6">
                            Demo Account: User <b>admin</b> &bull; Pass <b>admin</b>
                        </p>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
