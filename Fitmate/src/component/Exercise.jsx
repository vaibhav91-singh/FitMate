import React from "react";
import styles from "./exercise.module.css";

function Exercise() {
    return (
        <div>



            {/* Second Hero Card */}
            <div className={`${styles.hero} ${styles.second}`}>
                <img
                    className={styles.heroProfileImg}
                    src="https://i.pinimg.com/originals/9f/b1/ff/9fb1ffb05dd28039d1a06ad8e90cbd75.jpg"
                    alt="hero2"
                />
                <div className={styles.heroDescriptionBk}></div>
                <div className={styles.heroLogo}>
                    <img
                        src="https://miscmedia-9gag-fun.9cache.com/images/thumbnail-facebook/1557291375.3948_Dy2yZu_n.jpg"
                        alt="logo2"
                    />
                </div>
                <div className={styles.heroDescription}>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
                <div className={styles.heroDate}>
                    <p>20.02.2019</p>
                </div>
                <div className={styles.heroBtn}>
                    <a href="#">Learn More</a>
                </div>
            </div>
        </div>
    );
}

export default Exercise;
