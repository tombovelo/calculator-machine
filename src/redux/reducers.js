import { PRESS_KEY, CLEAR, CALCULATE } from './actions';

const initialState = {
  display: '0',
  expression: '',
  lastInput: null // 'number', 'operator', ou 'decimal'
};

const calculatorReducer = (state = initialState, action) => {
  switch (action.type) {
    case PRESS_KEY:
      return handlePress(state, action.payload);
    case CLEAR:
      return initialState;
    case CALCULATE:
      return handleCalculation(state);
    default:
      return state;
  }
};

const handlePress = (state, value) => {
  if (value === 'AC') return initialState;

  if (/[0-9]/.test(value)) return handleNumberInput(state, value);
  if (/[+\-*/]/.test(value)) return handleOperatorInput(state, value);
  if (value === '.') return handleDecimalInput(state);
  
  return state;
};

const handleNumberInput = (state, number) => {

  if (state.display === '0' && number === '0') return state;

  if (state.display === '0' || state.lastInput === 'operator') {
    return {
      display: number,
      expression: state.expression + number,
      lastInput: 'number'
    };
  }

  return {
    ...state,
    display: state.display + number,
    expression: state.expression + number,
    lastInput: 'number'
  };
};

const handleOperatorInput = (state, operator) => {
  // Cas spécial pour le signe négatif
  if (operator === '-' && (state.lastInput === 'operator' || state.lastInput === null)) {
    return {
      display: operator,
      expression: state.expression + operator,
      lastInput: 'number' // Marqué comme nombre pour permettre -3
    };
  }

  // Remplace l'opérateur précédent sauf si c'était un négatif
  if (state.lastInput === 'operator' && !state.display.startsWith('-')) {
    return {
      display: operator,
      expression: state.expression.slice(0, -1) + operator,
      lastInput: 'operator'
    };
  }

  return {
    display: operator,
    expression: state.expression + operator,
    lastInput: 'operator'
  };
};

const handleDecimalInput = (state) => {

  if (state.display.includes('.')) return state;

  if (state.lastInput === 'operator' || state.display === '0') {
    return {
      display: '0.',
      expression: state.expression + '0.',
      lastInput: 'decimal'
    };
  }

  return {
    ...state,
    display: state.display + '.',
    expression: state.expression + '.',
    lastInput: 'decimal'
  };

};

const cleanOperators = (expression) => {
    // 1. Remplace toutes les séquences d'opérateurs entre nombres par le dernier opérateur
    // 2. Garde les négations intactes
    return expression.replace(/(\d+)([+\-*/]+)(?=\d)/g, (match, beforeNum, operators) => {
      // Extraire le dernier opérateur valide
      const lastOperator = operators.match(/([+*/]|-(?!\d))/g)?.pop() || '';
      // Si le dernier opérateur est un -, vérifier s'il s'agit d'une négation
      const isNegation = lastOperator === '-' && !operators.includes('+');
      // Garder le dernier opérateur seulement s'il n'est pas une négation isolée
      return beforeNum + (isNegation ? operators : lastOperator);
    });
  }

const handleCalculation = (state) => {

  if (!state.expression) return state;
  
  try {
    // Transformation spéciale pour les nombres négatifs
    const processedExpr = cleanOperators(state.expression);
    // Évaluation sécurisée
    const result = String(eval(processedExpr));
    return {
      display: result,
      expression: result,
      lastInput: 'number'
    };
  } catch {
    return {
      ...initialState,
      display: 'Error'
    };
  }
};

export default calculatorReducer;