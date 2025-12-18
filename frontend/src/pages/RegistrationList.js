import React, {useEffect, useState} from 'react';
import api from '../services/api';
import '../styles/list.css';
import { Button } from '../shared/Button';
import RegistrationForm from './RegistrationForm';
import Toast from '../shared/Toast';

export default function RegistrationList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async (q = '', p = 0) => {
    setLoading(true);
    try {
      const url = q ? `/api/registrations/search?q=${encodeURIComponent(q)}&page=${p}&size=${size}` : `/api/registrations?page=${p}&size=${size}`;
      const res = await api.get(url);
      setItems(res.data.content || []);
      setPage(p);
    } catch (e) {
      console.error(e);
      setToast('Failed to load registrations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  useEffect(() => {
    const onAppRefresh = () => load(query, page);
    window.addEventListener('app:refresh', onAppRefresh);
    return () => window.removeEventListener('app:refresh', onAppRefresh);
  }, [query, page]);

  const onCreate = () => { setEditing(null); setShowForm(true); };
  const onEdit = (item) => { setEditing(item); setShowForm(true); };
  const onDelete = async (id) => {
    if (!window.confirm('Delete this registration?')) return;
    try {
      await api.delete(`/api/registrations/${id}`);
      setToast('Deleted successfully');
      load(query, page);
    } catch (e) { console.error(e); }
  };

  const onSearch = (e) => { e.preventDefault(); load(query, 0); };

  return (
    <div className="list-page container">
      <div className="toolbar">
        <form onSubmit={onSearch} className="search-form">
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name or country" />
          <Button type="submit">Search</Button>
        </form>
        <div className="toolbar-actions">
          <Button onClick={() => load(query, 0)} styleType="small">{loading ? 'Loading...' : 'Refresh'}</Button>
          <Button onClick={onCreate}>Create</Button>
        </div>
      </div>

      <table className="reg-table">
        <thead>
          <tr><th>Name</th><th>Surname</th><th>Age</th><th>DOB</th><th>Country</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {items.map(it => (
            <tr key={it.id}>
              <td>{it.name}</td>
              <td>{it.surname}</td>
              <td>{it.age}</td>
              <td>{it.dateOfBirth}</td>
              <td>{it.country}</td>
              <td>
                <Button onClick={()=>onEdit(it)}>Edit</Button>
                <Button onClick={()=>onDelete(it.id)} variant="danger">Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && <RegistrationForm item={editing} onClose={()=>{setShowForm(false); load(query,page);}} onToast={setToast} />}

      {toast && <Toast message={toast} onClose={()=>setToast(null)} />}
    </div>
  );
}
