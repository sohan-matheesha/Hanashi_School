import React from 'react';
import { Link } from 'react-router-dom';
import { lessons } from '../data/lessons';
import { Book } from 'lucide-react';

const Lessons: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <h1 className="text-3xl font-bold text-indigo-japan mb-2 font-japanese">Lessons</h1>
            <h2 className="text-xl text-gray-600 mb-8 font-sinhala">පාඩම් මාලාව</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {lessons.map((lesson) => (
                    <div key={lesson.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow border-t-4 border-indigo-japan">
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-japan">
                                    <Book size={24} />
                                </div>
                                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full uppercase tracking-wide">
                                    {lesson.type}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold mb-1 text-gray-900">{lesson.title}</h3>
                            <p className="text-gray-500 font-sinhala mb-4 text-sm">{lesson.title_sinhala}</p>
                            <p className="text-gray-600 text-sm mb-6">{lesson.description}</p>

                            <Link
                                to={`/lessons/${lesson.id}`}
                                className="block w-full text-center py-2 px-4 bg-indigo-japan hover:bg-indigo-900 text-white font-medium rounded-lg transition-colors"
                            >
                                Start Learning
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Lessons;
