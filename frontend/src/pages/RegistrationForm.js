import React, {useState, useEffect} from 'react';
import api from '../services/api';
import { Button } from '../shared/Button';
import '../styles/form.css';

export default function RegistrationForm({item, onClose, onToast}){
  const [form, setForm] = useState({name:'', surname:'', age:'', dateOfBirth:'', country:''});

  useEffect(()=>{
    if(item) setForm({...item});
  },[item]);

  const handle = (e) => setForm({...form, [e.target.name]: e.target.value});

  const submit = async (e) => {
    e.preventDefault();
    try{
      // prepare payload: normalize date format to yyyy-MM-dd and coerce types
      const payload = {...form};
      if (payload.age !== undefined && payload.age !== null && payload.age !== '') {
        payload.age = Number(payload.age);
      } else {
        payload.age = null;
      }
      if (payload.dateOfBirth) {
        // common user input formats: dd-MM-yyyy, dd/MM/yyyy, or yyyy-MM-dd
        const d = payload.dateOfBirth;
        if (/^\d{2}[-\/]\d{2}[-\/]\d{4}$/.test(d)) {
          const parts = d.split(/[-\/]/);
          // parts: [dd,MM,yyyy]
          payload.dateOfBirth = `${parts[2]}-${parts[1].padStart(2,'0')}-${parts[0].padStart(2,'0')}`;
        } else {
          // assume already ISO (yyyy-mm-dd)
          payload.dateOfBirth = d;
        }
      } else {
        payload.dateOfBirth = null;
      }

      if(item && item.id){
        await api.put(`/api/registrations/${item.id}`, payload);
        onToast('Updated successfully');
      } else {
        await api.post('/api/registrations', payload);
        onToast('Created successfully');
      }
      onClose();
    }catch(err){
      console.error(err);
      // Try to display useful server error message
      const msg = err?.response?.data?.message || err?.response?.data?.error || 'Operation failed';
      onToast(msg);
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-card">
        <h3>{item? 'Edit Registration' : 'Create Registration'}</h3>
        <form onSubmit={submit}>
          <label>Name</label>
          <input name="name" value={form.name||''} onChange={handle} required />

          <label>Surname</label>
          <input name="surname" value={form.surname||''} onChange={handle} required />

          <label>Age</label>
          <input name="age" type="number" value={form.age||''} onChange={handle} />

          <label>Date of Birth</label>
          <input name="dateOfBirth" type="date" value={form.dateOfBirth||''} onChange={handle} />

          <label>Country</label>
          <input name="country" value={form.country||''} onChange={handle} />

          <div className="form-actions">
            <Button type="submit">Save</Button>
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
