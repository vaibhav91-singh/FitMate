import React from 'react';
import { Link } from 'react-router-dom';
import style from './HomePage.module.css';

const HomePage = () => {
    return (
        <div className={style.homePageContainer}>
            {/* Hero Section */}
            <section className={style.heroSection}>
                <div className={style.heroContent}>
                    <h1>Workout from Home</h1>
                    <p>Your personal guide to a healthier you, right from your living room. We use AI to help you master your form.</p>
                    <Link to="/start-workout" className={style.ctaButton}>
                        Start Your Workout
                    </Link>
                </div>
            </section>

            {/* Feature Overview Section */}
            <section className={style.featuresSection}>
                <h2>Features Designed for You</h2>
                <div className={style.featuresGrid}>
                    <div className={style.featureCard}>
                        <h3>Posture Detection</h3>
                        <p>Our AI-powered tool gives you real-time feedback to ensure you perform exercises safely and effectively.</p>
                    </div>
                    <div className={style.featureCard}>
                        <h3>Custom Routines</h3>
                        <p>Build your own daily routine or choose from our pre-made plans to match your fitness goals.</p>
                    </div>
                    <div className={style.featureCard}>
                        <h3>Performance Tracking</h3>
                        <p>Log your progress, track your stats, and celebrate your milestones to stay motivated.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;