import React from 'react';
import '../styles/button.css';
import theme from '../theme/theme';

export const Button = ({children, onClick, type='button', variant='primary'}) => {
  const style = {
    background: variant === 'primary' ? theme.buttonColor : variant === 'danger' ? theme.dangerColor : theme.secondaryColor,
    color: theme.textOnPrimary
  };
  return <button className="btn" type={type} style={style} onClick={onClick}>{children}</button>;
};

export default Button;
