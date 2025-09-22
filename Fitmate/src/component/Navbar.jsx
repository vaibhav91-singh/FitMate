
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import style from './Navbar.module.css';
import { FaBars, FaTimes } from 'react-icons/fa';
{/* <style>
@import url('https://fonts.googleapis.com/css2?family=SUSE+Mono:ital,wght@0,100..800;1,100..800&display=swap');
</style> */}

const Navbar = () => {
    const [click, setClick] = useState(false);

    const handleClick = () => setClick(!click);
    const closeMobileMenu = () => setClick(false);

    return (
        <nav className={style.navbar}>
            <div className={style.navbarContainer}>
                <Link to="/" className={style.navbarLogo} onClick={closeMobileMenu}>
                    {/* <img src="./logo.png" alt="" /> */}
                    FitMate
                </Link>
                <div className={style.menuIcon} onClick={handleClick}>
                    {click ? <FaTimes /> : <FaBars />}
                </div>
                <ul className={click ? `${style.navMenu} ${style.active}` : style.navMenu}>
                    <li className={style.navItem}>
                        <Link to="/daily-routine" className={style.navLinks} onClick={closeMobileMenu}>
                            Daily Routine
                        </Link>
                    </li>
                    <li className={style.navItem}>
                        <Link to="/exercise-recommendation" className={style.navLinks} onClick={closeMobileMenu}>
                            Recommendations
                        </Link>
                    </li>
                    <li className={style.navItem}>
                        <Link to="/performance" className={style.navLinks} onClick={closeMobileMenu}>
                            Your Performance
                        </Link>
                    </li>
                    <li className={style.navItem}>
                        <Link to="/yoga" className={style.navLinks} onClick={closeMobileMenu}>
                            Yoga
                        </Link>
                    </li>
                    <li className={style.navItem}>
                        <Link to="/start-workout" className={`${style.navLinks} ${style.navButton}`} onClick={closeMobileMenu}>
                            Start Workout
                        </Link>
                    </li>
                    <li className={style.AccountItem}>
                        <Link to="/exercise-Account" className={style.navLinks} onClick={closeMobileMenu}>
                            Account
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;