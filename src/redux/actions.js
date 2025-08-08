export const PRESS_KEY = 'PRESS_KEY';
export const CLEAR = 'CLEAR';
export const CALCULATE = 'CALCULATE';

export const pressKey = (value) => ({
  type: PRESS_KEY,
  payload: value
});

export const clear = () => ({ type: CLEAR });
export const calculate = () => ({ type: CALCULATE });