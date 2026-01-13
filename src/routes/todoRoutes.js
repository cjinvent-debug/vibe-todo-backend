const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// 모든 할일 목록 조회 (GET /api/todos)
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 }); // 최신순 정렬

    res.status(200).json({
      success: true,
      message: '할일 목록을 성공적으로 조회했습니다.',
      count: todos.length,
      data: todos
    });
  } catch (error) {
    console.error('할일 목록 조회 에러:', error);
    res.status(500).json({
      success: false,
      message: '할일 목록 조회 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// 특정 할일 조회 (GET /api/todos/:id)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다.'
      });
    }

    res.status(200).json({
      success: true,
      message: '할일을 성공적으로 조회했습니다.',
      data: todo
    });
  } catch (error) {
    console.error('할일 조회 에러:', error);
    
    // 잘못된 ID 형식인 경우
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: '잘못된 할일 ID 형식입니다.'
      });
    }

    res.status(500).json({
      success: false,
      message: '할일 조회 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// 할일 생성 (POST /api/todos)
router.post('/', async (req, res) => {
  try {
    const { title, description, completed } = req.body;

    // title은 필수 필드
    if (!title) {
      return res.status(400).json({
        success: false,
        message: '할일 제목(title)은 필수입니다.'
      });
    }

    // 새로운 할일 생성
    const newTodo = new Todo({
      title,
      description: description || '',
      completed: completed || false
    });

    // 데이터베이스에 저장
    const savedTodo = await newTodo.save();

    res.status(201).json({
      success: true,
      message: '할일이 성공적으로 생성되었습니다.',
      data: savedTodo
    });
  } catch (error) {
    console.error('할일 생성 에러:', error);
    res.status(500).json({
      success: false,
      message: '할일 생성 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// 할일 수정 (PUT /api/todos/:id)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    // 할일 존재 여부 확인
    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다.'
      });
    }

    // 수정할 필드 업데이트
    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (completed !== undefined) todo.completed = completed;

    // 데이터베이스에 저장
    const updatedTodo = await todo.save();

    res.status(200).json({
      success: true,
      message: '할일이 성공적으로 수정되었습니다.',
      data: updatedTodo
    });
  } catch (error) {
    console.error('할일 수정 에러:', error);

    // 잘못된 ID 형식인 경우
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: '잘못된 할일 ID 형식입니다.'
      });
    }

    // 유효성 검사 에러
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: '입력 데이터가 유효하지 않습니다.',
        error: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: '할일 수정 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// 할일 삭제 (DELETE /api/todos/:id)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // 할일 존재 여부 확인 및 삭제
    const todo = await Todo.findByIdAndDelete(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다.'
      });
    }

    res.status(200).json({
      success: true,
      message: '할일이 성공적으로 삭제되었습니다.',
      data: todo
    });
  } catch (error) {
    console.error('할일 삭제 에러:', error);

    // 잘못된 ID 형식인 경우
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: '잘못된 할일 ID 형식입니다.'
      });
    }

    res.status(500).json({
      success: false,
      message: '할일 삭제 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

module.exports = router;
