import React, {useEffect} from 'react';
import '../styles/toast.css';

export default function Toast({message, onClose}){
  useEffect(()=>{
    const t = setTimeout(()=> onClose(), 3000);
    return ()=> clearTimeout(t);
  },[]);

  return (
    <div className="toast">{message}</div>
  );
}
