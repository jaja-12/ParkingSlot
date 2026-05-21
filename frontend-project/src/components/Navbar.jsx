import { Link, useNavigate } from 'react-router-dom';
import Button from './Button';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    return (
        <nav className="bg-gradient-to-r from-primary to-primary-dark shadow-lg border-b border-primary/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/slots" className="flex items-center gap-3 hover:opacity-90 transition">
                        <div className="text-2xl">🚘</div>
                        <div>
                            <div className="text-xl font-bold text-white">SmartPark PSSMS</div>
                            <div className="text-xs text-primary-light">Parking Management System</div>
                        </div>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/slots" className="text-white hover:text-primary-light font-medium transition text-sm">
                            🅿️ Slots
                        </Link>
                        <Link to="/entry" className="text-white hover:text-primary-light font-medium transition text-sm">
                            📥 Entry
                        </Link>
                        <Link to="/exit" className="text-white hover:text-primary-light font-medium transition text-sm">
                            📤 Exit
                        </Link>
                        <Link to="/reports" className="text-white hover:text-primary-light font-medium transition text-sm">
                            📊 Reports
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        {user.username && (
                            <div className="hidden sm:block text-right">
                                <p className="text-white text-sm font-semibold">{user.username}</p>
                                <p className="text-primary-light text-xs">{user.role || 'User'}</p>
                            </div>
                        )}
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={handleLogout}
                        >
                            Logout
                        </Button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
