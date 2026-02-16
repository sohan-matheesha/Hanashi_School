import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Trophy, Flame, Star } from 'lucide-react';

const Dashboard: React.FC = () => {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-indigo-japan">Dashboard</h1>
                    <p className="text-gray-500">Welcome back, {user?.name} 👋</p>
                </div>
                <button onClick={logout} className="text-red-500 hover:text-red-700 font-medium">Logout</button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Stats Cards */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-orange-100 text-orange-600 rounded-xl">
                        <Flame size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Daily Streak</p>
                        <p className="text-2xl font-bold text-gray-900">{user?.streak} Days</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-yellow-100 text-yellow-600 rounded-xl">
                        <Star size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Total XP</p>
                        <p className="text-2xl font-bold text-gray-900">{user?.xp} XP</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                        <Trophy size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Current Level</p>
                        <p className="text-2xl font-bold text-gray-900">N5</p>
                    </div>
                </div>
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-4">Start Learning</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">


                {/* Modules */}
                <Link to="/lessons" className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
                    <h2 className="text-xl font-semibold mb-2">Lessons 📚</h2>
                    <p className="text-gray-600">Start learning Hiragana, Katakana, and Kanji.</p>
                </Link>

                <Link to="/practice" className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
                    <h2 className="text-xl font-semibold mb-2">Practice 🗣️</h2>
                    <p className="text-gray-600">Connect with tutors and community.</p>
                </Link>

                <Link to="/culture" className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
                    <h2 className="text-xl font-semibold mb-2">Culture 🎎</h2>
                    <p className="text-gray-600">Explore Japanese traditions.</p>
                </Link>

                <Link to="/quiz" className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition border-2 border-indigo-100">
                    <h2 className="text-xl font-semibold mb-2">Quiz Time ❓</h2>
                    <p className="text-gray-600">Test your knowledge!</p>
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;
