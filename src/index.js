// Todo Backend API Server
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/todo-db';

// CORS 미들웨어 설정
app.use(cors({
  origin: '*', // 모든 origin 허용 (프로덕션에서는 특정 origin만 허용하는 것이 좋습니다)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// JSON 파싱 미들웨어
app.use(express.json());

// 기본 라우트
app.get('/', (req, res) => {
  res.json({
    message: 'Todo Backend API Server',
    status: 'running'
  });
});

// Todo 라우터 연결
const todoRoutes = require('./routes/todoRoutes');
app.use('/api/todos', todoRoutes);

// MongoDB 연결
mongoose.connect(MONGODB_URI)
.then(() => {
  console.log('연결성공');
  // MongoDB 연결 성공 후 서버 시작
  startServer();
})
.catch((error) => {
  console.error('MongoDB 연결 실패:', error);
  process.exit(1);
});

// 서버 시작 함수
function startServer() {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  }).on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`포트 ${PORT}가 이미 사용 중입니다. 다른 포트를 사용하거나 기존 프로세스를 종료해주세요.`);
    } else {
      console.error('서버 에러:', error);
    }
    process.exit(1);
  });
}