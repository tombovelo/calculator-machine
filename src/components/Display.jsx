import React from 'react';
import styles from '../styles/Display.module.scss';

const Display = ({ value }) => (
  <div id="display" className={styles.display}>
    {value}
  </div>
);

export default Display;