import React from 'react';

const Culture: React.FC = () => {
    const articles = [
        {
            title: 'Japanese Bowing Etiquette (Ojigi)',
            title_sinhala: 'ජපන් ආචාර කිරීමේ ක්‍රම',
            image: 'https://images.unsplash.com/photo-1528164344705-4754268798dd?q=80&w=800&auto=format&fit=crop',
            excerpt: 'Bowing is a fundamental part of Japanese culture, used for greetings, apologies, and showing respect. The angle of the bow matters significantly.'
        },
        {
            title: 'Chopstick Manners',
            title_sinhala: 'චොප්ස්ටික් භාවිතය',
            image: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?q=80&w=800&auto=format&fit=crop',
            excerpt: 'Never stick your chopsticks vertically into a bowl of rice! Learn the do\'s and don\'ts of dining in Japan.'
        },
        {
            title: 'Hanami: Cherry Blossom Viewing',
            title_sinhala: 'හනාමි උත්සවය',
            image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
            excerpt: 'In spring, millions gather under blooming sakura trees to appreciate the transient beauty of nature.'
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <h1 className="text-3xl font-bold text-indigo-japan mb-2 font-japanese">Cultural Insights</h1>
            <h2 className="text-xl text-gray-600 mb-8 font-sinhala">සංස්කෘතික තොරතුරු</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((article, idx) => (
                    <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:transform hover:scale-105 transition duration-300">
                        <div className="h-48 overflow-hidden">
                            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold text-gray-900 mb-1">{article.title}</h3>
                            <h4 className="text-md text-indigo-600 font-sinhala mb-3">{article.title_sinhala}</h4>
                            <p className="text-gray-600 text-sm flex-1">{article.excerpt}</p>
                            <button className="mt-4 text-indigo-japan font-semibold hover:underline self-start">Read More &rarr;</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Culture;
