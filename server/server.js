const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');

const app = express();
const port = 3000;


const db = new Map();
//브라우저에 저장되는 쿠키의 KEY
const USER_COOKIE_KEY = 'USER';

//폴더
app.use(express.static(path.join(__dirname, '../public')));

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public', 'login.html'));
});
app.get('/home',(req,res)=>{
    res.sendFile(path.join(__dirname, '../public', 'mainPage.html'));
});

app.listen(port, () => {
    console.log(`http://localhost:${port} 실행 중입니다.`);
});



