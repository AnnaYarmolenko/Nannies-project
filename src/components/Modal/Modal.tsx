import { createPortal } from 'react-dom';
import styles from './Modal.module.css';
import { useEffect } from 'react';
import Cross from '@/assets/cross-icon.svg?react';

interface ModalProps {
  onClose: () => void;
  children: React.ReactNode;
  size?: 'sm' | 'lg';
}

export default function Modal({ onClose, children, size }: ModalProps) {
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return createPortal(
    <div onClick={handleBackdropClick} className={styles.backdrop}>
      <div className={`${styles.modal} ${size ? styles[size] : ''}`}>
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close modal">
          <Cross />
        </button>
        <div className={styles.modalContent}>{children}</div>
      </div>
    </div>,
    document.body
  );
}
