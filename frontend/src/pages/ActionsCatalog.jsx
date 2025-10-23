import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { useToasts } from '../components/ToastContext';

export default function ActionsCatalog(){
  const [repeatable, setRepeatable] = useState([]);
  const [onetime, setOnetime] = useState([]);
  const { addToast } = useToasts();

  useEffect(()=>{
    const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';
    axios.get(API + '/api/actions/repeatable').then(r=>setRepeatable(r.data)).catch(()=>{});
    axios.get(API + '/api/actions/onetime').then(r=>setOnetime(r.data)).catch(()=>{});
  },[]);

  const logAction = async (action, type)=>{
    const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';
    const token = localStorage.getItem('token');
    if(!token) return alert('Please login to log actions');
    try{
      const res = await axios.post(API + '/api/actions/log', { actionId: action._id, actionName: action.name, score: action.score, type }, { headers: { Authorization: 'Bearer ' + token } });
      if(res.data && res.data.newBadges && res.data.newBadges.length>0){
        for(const b of res.data.newBadges){
          addToast('New Badge Earned: ' + b.name, b.description, b.category);
        }
      } else {
        addToast('Action logged', action.name + ' — ' + action.score + ' pts', 'Logged Action');
      }
    }catch(err){ alert('Logging failed: ' + (err.response?.data?.error || err.message)); }
  };

  return (
    <div className="max-w-5xl mx-auto grid gap-6">
      <section>
        <h3 className="text-xl font-bold mb-2">Repeatable Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {repeatable.map(a=> (
            <div key={a._id} className="p-3 border rounded bg-white flex justify-between">
              <div>
                <div className="font-semibold">{a.name}</div>
                <div className="text-sm text-gray-600">{a.category}</div>
              </div>
              <div className="text-right">
                <div className="text-green-600 font-bold">{a.score} pts</div>
                <button onClick={()=>logAction(a,'repeatable')} className="mt-2 bg-green-600 text-white px-3 py-1 rounded">Log</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-xl font-bold mb-2">One-Time Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {onetime.map(a=> (
            <div key={a._id} className="p-3 border rounded bg-white flex justify-between">
              <div>
                <div className="font-semibold">{a.name}</div>
                <div className="text-sm text-gray-600">{a.category}</div>
              </div>
              <div className="text-right">
                <div className="text-green-600 font-bold">{a.score} pts</div>
                <button onClick={()=>logAction(a,'onetime')} className="mt-2 bg-green-600 text-white px-3 py-1 rounded">Log</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
