import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import Calculator from './components//Calculator';
import styles from './styles/App.module.scss';

function App() {
  return (
    <Provider store={store}>
      <div className={styles.app}>
        <Calculator />
      </div>
    </Provider>
  );
}

export default App;
