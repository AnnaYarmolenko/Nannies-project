import { useState } from 'react';
import type { NannyWithId } from '@/types/nanny';
import styles from './NannyCard.module.css';
import Map from '@/assets/map.svg?react';
import Star from '@/assets/star.svg?react';
import Heart from '@/assets/heart.svg?react';
import Vector from '@/assets/vector.svg?react';
import { AgeCalculator } from '@/hooks/useAgeCalculator';
import { Button } from '../Button/Button';
import { AppointmentModal } from '../Modal/AppointmentModal/AppointmentModal';

type NannyCArdProps = {
  nanny: NannyWithId;
};

export function NanniesCard({ nanny }: NannyCArdProps) {
  const age = AgeCalculator(nanny.birthday);
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };
  const openAppointment = () => setIsModalOpen(true);
  const closeAppointment = () => setIsModalOpen(false);

  return (
    <div className={styles.container}>
      <div className={styles.avatarContainer}>
        <img
          src={nanny.avatar_url}
          alt="Nanny avatar"
          className={styles.avatar}
        />
        <span className={styles.dot}></span>
      </div>
      <div className={styles.nannyInfoContainer}>
        <div className={styles.descContainer}>
          <div className={styles.nameContainer}>
            <p className={styles.nanny}>Nanny</p>
            <h2 className={styles.name}>{nanny.name}</h2>
          </div>
          <div className={styles.infoContainer}>
            <div className={styles.info}>
              <p>
                <Map className={styles.map} /> {nanny.location}
              </p>
              <Vector />
              <p>
                <Star /> Rating: {nanny.rating}
              </p>
              <Vector />
              <p>
                Price / 1 hour:{' '}
                <span className={styles.price}>{nanny.price_per_hour}$</span>
              </p>
            </div>

            <div>
              <Heart />
            </div>
          </div>
        </div>
        <ul className={styles.list}>
          <li>
            Age: <span>{age}</span>
          </li>
          <li>
            Experience: <span>{nanny.experience}</span>
          </li>
          <li>
            Kids Age: <span>{nanny.kids_age}</span>
          </li>
          <li>
            Characters: <span>{nanny.characters.join(', ')}</span>
          </li>
          <li>
            Education: <span>{nanny.education}</span>
          </li>
        </ul>
        <p className={styles.about}>{nanny.about}</p>
        {!isVisible && (
          <Button
            type="button"
            variant="secondary"
            className={styles.button}
            onClick={toggleVisibility}>
            <span className={styles.readMore}>Read more</span>
          </Button>
        )}

        {isVisible && (
          <div className={styles.reviewItem}>
            {nanny.reviews.map((review, index) => (
              <li key={index}>
                <div className={styles.reviewerContainer}>
                  <p className={styles.avatarReviewer}>
                    <span className={styles.letter}>
                      {review.reviewer.slice(0, 1)}
                    </span>
                  </p>
                  <div>
                    <p className={styles.reviewer}>{review.reviewer}</p>
                    <div className={styles.ratingContainer}>
                      <Star />
                      <p className={styles.rating}>{review.rating}</p>
                    </div>
                  </div>
                </div>

                <p className={styles.comment}>{review.comment}</p>
              </li>
            ))}
            <div className={styles.appointmentButton}>
              <Button type="button" variant="primary" onClick={openAppointment}>
                Make an appointment
              </Button>
              {isModalOpen && <AppointmentModal onClose={closeAppointment} nanny={nanny}/>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
