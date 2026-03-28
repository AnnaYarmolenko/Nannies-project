import type { ReactNode } from 'react';
import styles from './Button.module.css';
import { Link } from 'react-router-dom';

type ButtonProps = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  to?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
} & React.ButtonHTMLAttributes<HTMLButtonElement>;;

export function Button({
  children,
  className = '',
  onClick,
  type = 'button',
  variant='primary',
  to,
...props
}: ButtonProps) {
    const classes = `${styles.button} ${styles[variant]} ${className}`;
    
  if (to) {
    return <Link to={to} className={classes} >{children}</Link>;
  }

  return (
    <button
      className={classes}{...props}
      type={type}
      onClick={onClick}>
      {children}
    </button>
  );
}
