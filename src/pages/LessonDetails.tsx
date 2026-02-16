import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { lessons } from '../data/lessons';
import { ChevronLeft, ChevronRight, CheckCircle, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LessonDetails: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const lesson = lessons.find(l => l.id === id);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [completed, setCompleted] = useState(false);

    if (!lesson) {
        return <div className="p-8 text-center text-red-500">Lesson not found</div>;
    }

    const currentItem = lesson.content[currentIndex];
    const progress = ((currentIndex + 1) / lesson.content.length) * 100;

    const handleNext = () => {
        setIsFlipped(false);
        if (currentIndex < lesson.content.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            setCompleted(true);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setIsFlipped(false);
            setCurrentIndex(prev => prev - 1);
        }
    };

    if (completed) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-sakura-50 p-4">
                <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md w-full">
                    <div className="mx-auto bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle size={40} className="text-green-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Lesson Complete!</h2>
                    <p className="text-gray-600 mb-8 font-sinhala">සුබ පැතුම්! ඔබ මෙම පාඩම සාර්ථකව අවසන් කළා.</p>
                    <div className="space-y-3">
                        <button onClick={() => { setCompleted(false); setCurrentIndex(0); }} className="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium flex items-center justify-center gap-2">
                            <RotateCcw size={18} /> Review Again
                        </button>
                        <button onClick={() => navigate('/lessons')} className="w-full py-3 px-4 bg-indigo-japan text-white rounded-lg hover:bg-indigo-900 transition font-medium">
                            Back to Lessons
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <div className="bg-white shadow p-4 flex items-center justify-between">
                <Link to="/lessons" className="text-gray-500 hover:text-indigo-japan flex items-center gap-1">
                    <ChevronLeft size={20} /> Back
                </Link>
                <div className="flex-1 mx-8 max-w-md">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>{currentIndex + 1} / {lesson.content.length}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-indigo-japan h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
                <div className="w-20"></div> {/* Spacer */}
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-6">
                <div className="max-w-md w-full perspective-1000 h-96 relative cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex + (isFlipped ? '-flipped' : '')}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            className={`w-full h-full bg-white rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 border-2 ${isFlipped ? 'border-indigo-300 bg-indigo-50' : 'border-gray-100'}`}
                        >
                            {!isFlipped ? (
                                <>
                                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Tap to reveal</span>
                                    <h1 className="text-9xl font-bold text-gray-800 mb-4 font-japanese">{currentItem.char}</h1>
                                    <p className="text-2xl text-indigo-600 font-medium">{currentItem.romaji}</p>
                                </>
                            ) : (
                                <>
                                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Pronunciation & Meaning</span>
                                    <h2 className="text-6xl font-bold text-indigo-japan mb-6 font-sinhala">{currentItem.sinhala_pronounce}</h2>
                                    {currentItem.example_word && (
                                        <div className="text-center bg-white p-4 rounded-xl border border-indigo-100 w-full">
                                            <p className="text-sm text-gray-500 mb-1">Example</p>
                                            <p className="text-2xl font-japanese mb-1">{currentItem.example_word}</p>
                                            <p className="text-lg text-gray-700 font-sinhala">{currentItem.example_meaning_sinhala}</p>
                                        </div>
                                    )}
                                </>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <p className="mt-8 text-gray-400 text-sm">Tap the card to flip</p>

                <div className="flex gap-4 mt-8 w-full max-w-md">
                    <button
                        onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                        disabled={currentIndex === 0}
                        className={`flex-1 py-3 px-6 rounded-xl font-medium flex items-center justify-center gap-2 ${currentIndex === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md'}`}
                    >
                        <ChevronLeft size={20} /> Prev
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); handleNext(); }}
                        className="flex-1 py-3 px-6 bg-indigo-japan text-white rounded-xl font-medium shadow-lg hover:bg-indigo-900 transition-transform active:scale-95 flex items-center justify-center gap-2"
                    >
                        {currentIndex === lesson.content.length - 1 ? 'Finish' : 'Next'} <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LessonDetails;
