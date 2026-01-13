const mongoose = require('mongoose');
const todoSchema = require('./todoSchema');

// Todo 모델 생성 및 내보내기
const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;