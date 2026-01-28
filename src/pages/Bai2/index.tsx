import React, { useState, useEffect } from 'react';
import { Card, Input, Button, List, Checkbox, Space, Popconfirm } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

const TodoListApp = () => {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  // 1. Đọc dữ liệu từ localStorage khi load trang
  useEffect(() => {
    const savedTodos = localStorage.getItem('todoList');
    if (savedTodos) setTodos(JSON.parse(savedTodos));
  }, []);

  // 2. Lưu dữ liệu vào localStorage mỗi khi todos thay đổi
  useEffect(() => {
    localStorage.setItem('todoList', JSON.stringify(todos));
  }, [todos]);

  const addOrUpdateTodo = () => {
    if (!inputValue.trim()) return;

    if (editingId !== null) {
      setTodos(todos.map(t => t.id === editingId ? { ...t, text: inputValue } : t));
      setEditingId(null);
    } else {
      const newTodo: TodoItem = { id: Date.now(), text: inputValue, completed: false };
      setTodos([...todos, newTodo]);
    }
    setInputValue('');
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const toggleComplete = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const startEdit = (todo: TodoItem) => {
    setEditingId(todo.id);
    setInputValue(todo.text);
  };

  return (
    <Card title="Bài 2: TodoList (LocalStorage)">
      <div style={{ display: 'flex', width: '100%', marginBottom: 20, gap: 8 }}>
        <Input 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="Thêm việc cần làm..."
          onPressEnter={addOrUpdateTodo}
        />
        <Button type="primary" onClick={addOrUpdateTodo}>
          {editingId !== null ? 'Cập nhật' : 'Thêm'}
        </Button>
      </div>

      <List
        bordered
        dataSource={todos}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button type="text" icon={<EditOutlined />} onClick={() => startEdit(item)} />,
              <Popconfirm title="Xóa task này?" onConfirm={() => deleteTodo(item.id)}>
                <Button type="text" danger icon={<DeleteOutlined />} />
              </Popconfirm>
            ]}
          >
            <Checkbox checked={item.completed} onChange={() => toggleComplete(item.id)}>
              <span style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>
                {item.text}
              </span>
            </Checkbox>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default TodoListApp;