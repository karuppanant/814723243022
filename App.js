import React, {useState,useEffect} from 'react';
import axios from 'axios';
import './app.css';

function App() {
    const [notifications, setNotifications] = useState([]);
    
    useEffect(() => {
        axios.get('http://localhost:5000/api/notifications')
            .then(response => {
                setNotifications(response.data);
            })
            .catch(err => console.error("Frontend Fetch Error:", err));
    }, []);

    return (
        <div className="app">
            <h1>priority notification engine</h1>
            <table className="notification-table">
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>Message</th>
                        <th>Timestamp</th>
                    </tr>
                </thead>
                <tbody>
                    {notifications.map((note) => (
                        <tr key={index} className={`row-${note.Type?.toLowerCase() || 'default'}`}>
                            <td className="type-cell">{note.Type}</td>
                            <td>{note.Message || note.Content || "No Data"}</td>
                            <td>{new Date(note.Timestamp).toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;