import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Mic, Globe, Trophy } from 'lucide-react';

const Home: React.FC = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-indigo-japan text-white">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/seigaiha.png')]"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 mb-12 md:mb-0">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 font-japanese leading-tight">
                            Master Japanese <br /> <span className="text-pink-400">Naturally</span>
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 text-indigo-100 font-sinhala max-w-lg">
                            සිංහල මාධ්‍යයෙන් ජපන් භාෂාව ඉගෙන ගන්න. සරලව, නිවැරදිව, සහ විනෝදයෙන්.
                        </p>
                        <div className="flex gap-4">
                            <Link to="/register" className="px-8 py-4 bg-pink-500 text-white rounded-full font-bold text-lg shadow-lg hover:bg-pink-600 transition transform hover:scale-105">
                                Get Started (නොමිලේ)
                            </Link>
                            <Link to="/login" className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-indigo-japan transition">
                                Login
                            </Link>
                        </div>
                    </div>
                    <div className="md:w-1/2 flex justify-center">
                        <div className="relative w-80 h-80 bg-gradient-to-tr from-pink-400 to-indigo-500 rounded-full flex items-center justify-center animate-pulse">
                            <span className="text-9xl font-japanese font-bold text-white opacity-90">あ</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4 font-sinhala">ඔබට ලැබෙන දේවල්</h2>
                        <p className="text-gray-600">Why choose Hanashi Code?</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 transition duration-300">
                            <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                                <BookOpen size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Structured Lessons</h3>
                            <p className="text-gray-600 font-sinhala">හිරගන, කතකන, සහ කන්ජි මුල සිට සරලව.</p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 transition duration-300">
                            <div className="w-14 h-14 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center mb-6">
                                <Mic size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Speak Confidently</h3>
                            <p className="text-gray-600 font-sinhala">හඬ සහ පණිවිඩ මගින් භාෂාව පුහුණු වන්න.</p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 transition duration-300">
                            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                                <Globe size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Cultural Insights</h3>
                            <p className="text-gray-600 font-sinhala">ජපන් සංස්කෘතිය සහ සිරිත් විරිත් ගැන දැනගන්න.</p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 transition duration-300">
                            <div className="w-14 h-14 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center mb-6">
                                <Trophy size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Gamified Learning</h3>
                            <p className="text-gray-600 font-sinhala">ක්‍රීඩා සහ ප්‍රශ්නාවලි මගින් ඉගෙනීම විනෝදයක් කරගන්න.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold font-japanese mb-4">Hanashi Code</h2>
                    <p className="text-gray-400 mb-8">Empowering Sri Lankans to master Japanese.</p>
                    <div className="text-sm text-gray-500">
                        &copy; 2024 Hanashi Code. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
