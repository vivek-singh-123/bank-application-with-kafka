import { useEffect, useState } from 'react';
import api from '../../services/api';
import './RulesPage.css';

export default function RulesPage() {
  const [rules, setRules] = useState([]);
  const [selected, setSelected] = useState(null);
  const [code, setCode] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    api.get('/api/admin/rules').then(res => setRules(res.data));
  }, []);

  const loadRule = (name) => {
    setStatus('');
    api.get(`/api/admin/rules/${name}`)
      .then(res => {
        setSelected(name);
        setCode(res.data);
      });
  };

  const save = () => {
    api.put(`/api/admin/rules/${selected}`, code)
      .then(() => setStatus('Saved successfully!'))
      .catch(() => setStatus('Error saving.'));
  };

  const create = () => {
    const name = prompt('New rule name (no extension):');
    if (!name) return;
    setStatus('');
    api.post(`/api/admin/rules/${name}`, code)
      .then(() => {
        setRules(r => [...r, name]);
        setSelected(name);
        setStatus('Created and loaded.');
      })
      .catch(() => setStatus('Error creating.'));
  };

  return (
    <div className="rules-page">
      <aside className="rules-list">
        <h2>Rules</h2>
        <ul>
          {rules.map(r => (
            <li
              key={r}
              className={r===selected ? 'active' : ''}
              onClick={() => loadRule(r)}
            >
              {r}
            </li>
          ))}
        </ul>
        <button onClick={create}>+ New Rule</button>
      </aside>
      <main className="rules-editor">
        {!selected
          ? <p>Select a rule to view/edit</p>
          : <>
              <h2>Editing: {selected}.groovy</h2>
              <textarea
                value={code}
                onChange={e => setCode(e.target.value)}
              />
              <div className="editor-actions">
                <button onClick={save}>Save</button>
                {status && <span className="status">{status}</span>}
              </div>
            </>
        }
      </main>
    </div>
  );
}
