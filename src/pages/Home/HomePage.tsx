import { Button } from '@/components/Button/Button';
import styles from './HomePage.module.css';
import Arrow from '@/assets/arrow.svg?react';
import Header from '@/components/Header/Header';
import HomeImage from '@/assets/home-image.png';
import Check from '@/assets/check.svg?react';

export default function HomePage() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContainer}>
        <Header variant="home" />
        <div className={styles.heroContent}>
          <div className={styles.heroBg}>
            <div className={styles.smallContainer}>
              <div>
                <h1 className={styles.title}>
                  Make Life Easier for the Family:
                </h1>
                <h3 className={styles.description}>
                  Find Babysitters Online for All Occasions
                </h3>
              </div>

              <Button
                to="/nannies"
                variant="secondary"
                className={styles.btnStarted}>
                <span className={styles.btnText}>Get started</span>
                <Arrow />
              </Button>
            </div>
          </div>

          <div
            className={styles.heroImg}
            style={{ backgroundImage: `url(${HomeImage})` }}>
            <div className={styles.statistic}>
              <div className={styles.statisticCheck}>
                <Check />
              </div>

              <div>
                <p className={styles.statisticText}>Experienced nannies</p>
                <p className={styles.statisticNum}>15,000</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
