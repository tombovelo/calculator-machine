import React from 'react';
import styles from '../styles/Button.module.scss';

const Button = ({ id, onClick, children, className }) => {
  const buttonClass = `${styles.button} ${className ? styles[className] : ''}`;
  
  return (
    <button
      id={id}
      className={buttonClass}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;