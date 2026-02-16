import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const questions = [
    {
        question: 'Select the correct Hiragana for "a"',
        options: ['あ', 'い', 'う', 'え'],
        correct: 'あ'
    },
    {
        question: 'What is "Water" in Japanese?',
        options: ['Mizu', 'Hi', 'Ki', 'Tsuchi'],
        correct: 'Mizu'
    },
    {
        question: 'Select the correct Katakana for "Ko"',
        options: ['コ', 'カ', 'キ', 'ク'],
        correct: 'コ'
    },
    {
        question: 'Meaning of "Arigatou"',
        options: ['Hello', 'Goodbye', 'Thank you', 'Sorry'],
        correct: 'Thank you'
    }
];

const Quiz: React.FC = () => {
    const navigate = useNavigate();
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    const handleAnswerOptionClick = (option: string) => {
        const correct = option === questions[currentQuestion].correct;
        setSelectedOption(option);
        setIsCorrect(correct);

        if (correct) {
            setScore(score + 1);
        }

        setTimeout(() => {
            const nextQuestion = currentQuestion + 1;
            if (nextQuestion < questions.length) {
                setCurrentQuestion(nextQuestion);
                setSelectedOption(null);
                setIsCorrect(null);
            } else {
                setShowScore(true);
            }
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-indigo-900 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full">
                {showScore ? (
                    <div className="text-center">
                        <div className="mb-6">
                            <h2 className="text-3xl font-bold text-gray-800">Quiz Completed!</h2>
                            <p className="text-gray-500 mt-2">Here is your result</p>
                        </div>
                        <div className="text-6xl font-black text-indigo-600 mb-6">
                            {score} <span className="text-2xl text-gray-400 font-medium">/ {questions.length}</span>
                        </div>
                        <p className="text-lg mb-8">{score === questions.length ? 'Perfect! 🎉' : score > questions.length / 2 ? 'Great job! 👍' : 'Keep practicing! 💪'}</p>
                        <button onClick={() => navigate('/dashboard')} className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition">
                            Back to Dashboard
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="mb-8">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-gray-500 font-medium">Question {currentQuestion + 1}/{questions.length}</span>
                                <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-3 py-1 rounded-full">XP +10</span>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800">{questions[currentQuestion].question}</h2>
                        </div>
                        <div className="space-y-4">
                            {questions[currentQuestion].options.map((option) => (
                                <motion.button
                                    key={option}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => !selectedOption && handleAnswerOptionClick(option)}
                                    className={`w-full p-4 rounded-xl text-left border-2 flex justify-between items-center transition-all ${selectedOption === option
                                            ? isCorrect
                                                ? 'bg-green-100 border-green-500 text-green-800'
                                                : 'bg-red-100 border-red-500 text-red-800'
                                            : 'border-gray-100 hover:border-indigo-200 hover:bg-gray-50'
                                        }`}
                                >
                                    <span className="font-semibold text-lg">{option}</span>
                                    {selectedOption === option && (
                                        isCorrect ? <Check size={20} className="text-green-600" /> : <X size={20} className="text-red-600" />
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Quiz;
