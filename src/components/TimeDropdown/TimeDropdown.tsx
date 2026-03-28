import styles from './TimeDropdown.module.css';
import { useState } from 'react';
import Clock from '@/assets/clock.svg?react';

type TimeDropdownProps = {
  value?: string;
  onChange: (value: string) => void;
};

export function TimeDropdown({ value = '09:00', onChange }: TimeDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const times = [];
  for (let i = 0; i < 24; i++) {
    for (let j = 0; j < 60; j += 30) {
      const hour = i.toString().padStart(2, '0');
      const minute = j.toString().padStart(2, '0');
      times.push(`${hour}:${minute}`);
    }
  }

  const startIndex = times.indexOf('09:00');
const orderedTimes = [
  ...times.slice(startIndex),
  ...times.slice(0, startIndex),
];

  const handleSelect = (time: string) => {
    onChange(time);
    setIsOpen(false);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.input} onClick={() => setIsOpen(prev => !prev)}>
        <span className={styles.value}>{value}</span>
        <Clock className={styles.icon} />
      </div>

      {isOpen && (
        <div className={styles.dropdown}>
          <p className={styles.title}>Meeting time</p>
          <ul className={styles.list}>
            {orderedTimes.map(time => (
              <li
                key={time}
                onClick={() => handleSelect(time)}>
                {time.split(':').map((part, i) => (
                  <span key={i}>
                    {part}
                    {i === 0 && <span className={styles.colon}>:</span>}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
