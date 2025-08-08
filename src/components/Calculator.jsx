import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { pressKey, clear, calculate } from '../redux/actions';
import Display from './Display';
import Button from './Button';
import styles from '../styles/Calculator.module.scss';

const Calculator = () => {
  const display = useSelector((state) => state.display);
  const dispatch = useDispatch();

  const handleButtonClick = (value) => {
    if (value === 'AC') {
      dispatch(clear());
    } else if (value === '=') {
      dispatch(calculate());
    } else {
      dispatch(pressKey(value));
    }
  };

  const buttons = [
    { id: 'clear', value: 'AC', className: 'clear' },
    { id: 'divide', value: '/', className: 'operator' },
    { id: 'multiply', value: '*', className: 'operator' },
    { id: 'seven', value: '7' },
    { id: 'eight', value: '8' },
    { id: 'nine', value: '9' },
    { id: 'subtract', value: '-', className: 'operator' },
    { id: 'four', value: '4' },
    { id: 'five', value: '5' },
    { id: 'six', value: '6' },
    { id: 'add', value: '+', className: 'operator' },
    { id: 'one', value: '1' },
    { id: 'two', value: '2' },
    { id: 'three', value: '3' },
    { id: 'equals', value: '=', className: 'equals' },
    { id: 'zero', value: '0' },
    { id: 'decimal', value: '.' }
  ];

  return (
    <div className={styles.calculator}>
      <Display value={display} />
      <div className={styles.buttons}>
        {buttons.map((btn) => (
          <Button
            key={btn.id}
            id={btn.id}
            className={btn.className}
            onClick={() => handleButtonClick(btn.value)}
          >
            {btn.value}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;