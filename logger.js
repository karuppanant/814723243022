const axios=require('axios');
const log=async (stack,level,package,message) => {
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiI4MTQ3MjMyNDMwMjJAdHJwLnNybXRyaWNoeS5lZHUuaW4iLCJleHAiOjE3Nzc3MDc4ODMsImlhdCI6MTc3NzcwNjk4MywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImYwYmUyNTlmLTQyYmUtNDdlZi04ZDY4LTA1ZDVmMGZjZGVlYiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImthcnVwcGFuYW4gdCIsInN1YiI6IjAxMzE3MjlhLTFkZjItNGM5Ny1hZTNiLTVmYzUyNjI4ODA3NiJ9LCJlbWFpbCI6IjgxNDcyMzI0MzAyMkB0cnAuc3JtdHJpY2h5LmVkdS5pbiIsIm5hbWUiOiJrYXJ1cHBhbmFuIHQiLCJyb2xsTm8iOiI4MTQ3MjMyNDMwMjIiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiIwMTMxNzI5YS0xZGYyLTRjOTctYWUzYi01ZmM1MjYyODgwNzYiLCJjbGllbnRTZWNyZXQiOiJ2QmZTTkhXYkFNY1BDdXhRIn0.iNxLmW-SXb65fwLowpWD_SQhkY7p8qlWsT3GLMunaZI"
    try {
        const response = await axios.post(`http://20.207.122.201/evaluation-service/logs`, {
            stack: stack.toLowerCase(),
            level: level.toLowerCase(),
            package: package.toLowerCase(),
            message: message
        }, {
            headers: {'Authorization': `Bearer ${token}`}
        });

        console.log(`Log Created: ${response.data.logID}`);
    }catch (error){
    console.log("Logging failed:", error.response?.data || error.message);
    }
};

module.exports = log;