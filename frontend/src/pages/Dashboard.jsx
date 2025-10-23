import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Dashboard(){
  const [me, setMe] = useState(null);
  const [badgeMap, setBadgeMap] = useState({});

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token) return;
    const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';
    axios.get(API + '/api/users/me', { headers: { Authorization: 'Bearer ' + token } }).then(async r=>{
      setMe(r.data);
      try{
        const badges = await axios.get(API + '/api/badges');
        const map = {};
        for(const b of badges.data) map[b.id] = b.name;
        setBadgeMap(map);
      }catch(e){}
    }).catch(()=>{});
  },[]);
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      {!me && <p>Please login to see your dashboard.</p>}
      {me && (
        <div>
          <p className="font-semibold">Hello, {me.username}</p>
          <p>Total Points: <span className="font-bold text-green-600">{me.totalPoints}</span></p>
          <h3 className="mt-4 font-semibold">Badges</h3>
          <ul className="flex gap-2 mt-2">
            {me.badges.length === 0 && <li className="text-sm text-gray-500">No badges yet</li>}
            {me.badges.map(b => <li key={b} className="px-3 py-1 border rounded text-sm">{badgeMap[b] || b}</li>)}
          </ul>
          <h3 className="mt-4 font-semibold">Recent actions</h3>
          <ol className="mt-2 space-y-2">
            {me.actions.slice().reverse().slice(0,10).map(a => (
              <li key={a._id || a.date} className="p-2 border rounded flex justify-between">
                <div>
                  <div className="font-semibold">{a.actionName}</div>
                  <div className="text-sm text-gray-500">{new Date(a.date).toLocaleString()}</div>
                </div>
                <div className="font-bold text-green-600">{a.score} pts</div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
