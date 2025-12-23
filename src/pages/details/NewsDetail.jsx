import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const NewsDetail = () => {
    const { id } = useParams();

    // Mock content keyed by ID
    const article = {
        title: "Annual Manufacturing Industry Conference Concludes with Success",
        date: "October 24, 2025",
        author: "Communications Directorate",
        content: `
      <p class="mb-4">The 5th Annual Manufacturing Industry Conference concluded today in Addis Ababa, marking a significant milestone in Ethiopia's industrial journey. The event brought together over 500 stakeholders, including government officials, international investors, and local manufacturers.</p>
      <p class="mb-4">Key discussions focused on policy reforms to enhance the ease of doing business, specifically targeting the textile and leather sectors. The Director General emphasized the need for modernizing production through technology transfer.</p>
      <h3 class="text-xl font-bold text-blue-900 mt-8 mb-4">Strategic Agreements Signed</h3>
      <p class="mb-4">During the conference, three major agreements were signed with international partners to establish new agro-processing industrial parks in the Oromia and Amhara regions. These parks are expected to create over 10,000 jobs in the next two years.</p>
      <p class="mb-4">"This is a testament to our commitment to structural transformation," said the Minister of Industry. "We are building an ecosystem that supports sustainable growth."</p>
    `
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <Link to="/news" className="inline-flex items-center text-gray-500 hover:text-blue-900 mb-8 transition-colors">
                <ArrowLeft size={20} className="mr-2" />
                Back to News
            </Link>

            <motion.article
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Press Release</span>
                <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6 text-gray-900 leading-tight">
                    {article.title}
                </h1>

                <div className="flex items-center space-x-6 text-gray-500 mb-12 border-b border-gray-100 pb-8">
                    <div className="flex items-center">
                        <Calendar size={18} className="mr-2" />
                        {article.date}
                    </div>
                    <div className="flex items-center">
                        <User size={18} className="mr-2" />
                        {article.author}
                    </div>
                    <button className="ml-auto flex items-center text-blue-600 hover:text-blue-800">
                        <Share2 size={18} className="mr-2" />
                        Share
                    </button>
                </div>

                <div
                    className="prose prose-lg text-gray-700 max-w-none"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />
            </motion.article>
        </div>
    );
};

export default NewsDetail;
