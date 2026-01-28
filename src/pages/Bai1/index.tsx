import React, { useState, useEffect } from 'react';
import { Card, Input, Button, Alert, Space, Typography } from 'antd';

const GuessNumberGame = () => {
  const [targetNumber, setTargetNumber] = useState<number>(0);
  const [guess, setGuess] = useState<string>('');
  const [message, setMessage] = useState<string>('Hãy nhập một số từ 1 đến 100');
  const [attempts, setAttempts] = useState<number>(0);
  const [gameOver, setGameOver] = useState<boolean>(false);

  // Khởi tạo trò chơi mới
  const initGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setAttempts(0);
    setMessage('Trò chơi mới bắt đầu! Bạn có 10 lượt đoán.');
    setGameOver(false);
    setGuess('');
  };

  useEffect(() => { initGame(); }, []);

  const handleGuess = () => {
    const num = parseInt(guess);
    if (isNaN(num)) return;

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (num === targetNumber) {
      setMessage('Chúc mừng! Bạn đã đoán đúng!');
      setGameOver(true);
    } else if (newAttempts >= 10) {
      setMessage(`Bạn đã hết lượt! Số đúng là ${targetNumber}.`);
      setGameOver(true);
    } else if (num < targetNumber) {
      setMessage('Bạn đoán quá thấp!');
    } else {
      setMessage('Bạn đoán quá cao!');
    }
    setGuess('');
  };

  return (
    <Card title="Bài 1: Trò chơi đoán số (1-100)">
      <Space direction="vertical" style={{ width: '100%' }}>
        <Alert message={message} type={gameOver ? "info" : "warning"} showIcon />
        <Typography.Text>Số lượt đã dùng: {attempts}/10</Typography.Text>
        <Input 
          type="number" 
          value={guess} 
          onChange={(e) => setGuess(e.target.value)}
          disabled={gameOver}
          placeholder="Nhập số của bạn..."
          onPressEnter={handleGuess}
        />
        <Space>
          <Button type="primary" onClick={handleGuess} disabled={gameOver}>Đoán</Button>
          <Button onClick={initGame}>Chơi lại</Button>
        </Space>
      </Space>
    </Card>
  );
};

export default GuessNumberGame;