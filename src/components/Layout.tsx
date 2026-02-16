import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Mic, Coffee, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
    const { logout, user } = useAuth();
    const [isOpen, setIsOpen] = React.useState(false);
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path ? 'bg-indigo-800 text-white' : 'text-indigo-100 hover:bg-indigo-700';

    return (
        <nav className="bg-indigo-japan shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0">
                            <span className="text-white text-xl font-bold font-japanese tracking-wider">Hanashi Code</span>
                        </Link>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <Link to="/dashboard" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition ${isActive('/dashboard')}`}>
                                    <LayoutDashboard size={18} /> Dashboard
                                </Link>
                                <Link to="/lessons" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition ${isActive('/lessons')}`}>
                                    <BookOpen size={18} /> Lessons
                                </Link>
                                <Link to="/practice" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition ${isActive('/practice')}`}>
                                    <Mic size={18} /> Practice
                                </Link>
                                <Link to="/culture" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition ${isActive('/culture')}`}>
                                    <Coffee size={18} /> Culture
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-4 flex items-center md:ml-6 gap-4">
                            <span className="text-indigo-200 text-sm">Welcome, {user?.name}</span>
                            <button
                                onClick={logout}
                                className="bg-red-600 p-1 rounded-full text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                                title="Logout"
                            >
                                <LogOut size={18} className="m-1" />
                            </button>
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="bg-indigo-800 inline-flex items-center justify-center p-2 rounded-md text-indigo-200 hover:text-white hover:bg-indigo-700 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link to="/dashboard" className={`px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 transition block ${isActive('/dashboard')}`}>
                            <LayoutDashboard size={18} /> Dashboard
                        </Link>
                        <Link to="/lessons" className={`px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 transition block ${isActive('/lessons')}`}>
                            <BookOpen size={18} /> Lessons
                        </Link>
                        <Link to="/practice" className={`px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 transition block ${isActive('/practice')}`}>
                            <Mic size={18} /> Practice
                        </Link>
                        <Link to="/culture" className={`px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 transition block ${isActive('/culture')}`}>
                            <Coffee size={18} /> Culture
                        </Link>
                        <button
                            onClick={logout}
                            className="w-full text-left bg-red-600 text-white px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 mt-4"
                        >
                            <LogOut size={18} /> Logout
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
};

export default Layout;
