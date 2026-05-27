```javascript
const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// কানেকশন হ্যান্ডেল করা
io.on('connection', (socket) => {
    console.log('একজন ইউজার কানেক্ট হয়েছে:', socket.id);

    // পাসওয়ার্ড বা মেসেজ পাস করা
    socket.on('message', (data) => {
        socket.broadcast.emit('message', data); // অন্য ইউজারকে পাঠানো
    });

    // ফটো শেয়ারিং সিগন্যাল
    socket.on('photo', (data) => {
        socket.broadcast.emit('photo', data);
    });

    // WebRTC কল সিগন্যালিং
    socket.on('call-signal', (data) => {
        socket.broadcast.emit('call-signal', data);
    });

    socket.on('disconnect', () => {
        console.log('ইউজার ডিসকানেক্ট হয়েছে:', socket.id);
    });
});

http.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});