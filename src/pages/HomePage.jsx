import React from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Startups from '../components/Startups';
import Blog from '../components/Blog';
import TechStack from '../components/TechStack';
import Team from '../components/Team';
import Footer from '../components/Footer';

const HomePage = () => {
    return (
        <div style={{ background: '#0a0a0a' }}>
            <Navigation />

            <main>
                <Hero />
                <Startups />
                <Blog />
                <TechStack />
                <Team />
            </main>

            <Footer />
        </div>
    );
};

export default HomePage;
