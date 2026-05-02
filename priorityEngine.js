const express = require('express');
const cors=require('cors');
const axios = require('axios');
const log = require('./middleware/logger');

const app=express();
app.use(cors());

const API_URL = "http://20.207.122.201/evaluation-service/notifications";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiI4MTQ3MjMyNDMwMjJAdHJwLnNybXRyaWNoeS5lZHUuaW4iLCJleHAiOjE3Nzc3MDc3ODMsImlhdCI6MTc3NzcwNjg4MywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImNmYzgxNDI5LTM5NjgtNGY1Ny04YWZhLTJjZTA5NjIwMzgxMyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImthcnVwcGFuYW4gdCIsInN1YiI6IjAxMzE3MjlhLTFkZjItNGM5Ny1hZTNiLTVmYzUyNjI4ODA3NiJ9LCJlbWFpbCI6IjgxNDcyMzI0MzAyMkB0cnAuc3JtdHJpY2h5LmVkdS5pbiIsIm5hbWUiOiJrYXJ1cHBhbmFuIHQiLCJyb2xsTm8iOiI4MTQ3MjMyNDMwMjIiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiIwMTMxNzI5YS0xZGYyLTRjOTctYWUzYi01ZmM1MjYyODgwNzYiLCJjbGllbnRTZWNyZXQiOiJ2QmZTTkhXYkFNY1BDdXhRIn0.6mkRYiCskdylNoby0p2hfyYpGByiupfe1YN7fqcBjqQ"

const priorityMap = {
    'Placement': 3,
    'Result': 2,
    'Event': 1
};

app.get('/api/notifications' , async (requestAnimationFrame,res) => {
    try {
        await log("backend","info","service","Engine started");

        const response = await axios.get(API_URL, {
            headers: {'Authorization': `Bearer ${TOKEN}`}
        });

        const notificationsArray = response.data.notifications || response.data;

        const sortedNotifications = notificationsArray.sort((a,b) => {
            if (priorityMap[b.Type] != priorityMap[a.Type]) {
                return (priorityMap[b.type] || 0) - (priorityMap[a.type] || 0);
            } 
            return new Date(b.Timestamp) - new Date (a.Timestamp);
        });

        await log("backend","info","service",`Sorted ${sortedNotifications.length} items`);

        res.json(sortedNotifications.slice(0,5));
    }catch(error){
        await log("backend","error","handler","Engine failed");
        console.error("Engine Error:",error.message);
        res.status(500).json({error: "Failed to fetch notifications"});
    }
});

const port = 5000;
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`Frontend can now fetch from http://localhost:${port}api/notifications`);
});