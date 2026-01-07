import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, TrendingUp, Users, Globe, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import Partners from '../components/Partners';
import NewsSlider from '../components/NewsSlider';
import DigitalReform from '../components/DigitalReform';
import Newsletter from '../components/Newsletter';
import HeroSlider from '../components/HeroSlider';
import ImpactScenarios from '../components/ImpactScenarios';

const Home = () => {
    const { t } = useTranslation();

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="flex flex-col">
            {/* Hero Slider Section */}
            <HeroSlider />


            {/* Latest News Slider */}
            <NewsSlider />

            {/* Digital Reform Section */}
            <DigitalReform />

            {/* Impact Scenarios Section */}
            <ImpactScenarios />

            {/* Newsletter Section */}
            <Newsletter />

            {/* Partners Section */}
            <Partners />


        </div>
    );
};

export default Home;
