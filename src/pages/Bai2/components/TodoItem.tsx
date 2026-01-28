import React from 'react';
import { List, Checkbox, Button } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';


const TodoItem = ({ item, onToggle, onDelete }: any) => {
  return (
    <List.Item
      actions={[
        <Button 
          type="text" 
          danger 
          icon={<DeleteOutlined />} 
          onClick={() => onDelete(item.id)} 
        />
      ]}
    >
      <Checkbox 
        checked={item.completed} 
        onChange={() => onToggle(item.id)}
      >
        <span style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>
          {item.text}
        </span>
      </Checkbox>
    </List.Item>
  );
};

export default TodoItem;