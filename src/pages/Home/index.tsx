import React, { useState } from 'react';
import { message, Button } from 'antd';
import HandwritingModal from '@/components/HandwritingModal';

interface Props {}

// 手写菜品
const Home: React.FC<Props> = () => {
  const [show, setShow] = useState(false);

  // 确认提交
  const handleConfirm = (name: string) => {
    if (!name) {
      message.error('请输入菜品名称');
      return;
    }
    message.success(`已输入菜品：${name}`);
    setShow(false);
  };

  const handleCancel = () => {
    setShow(false);
  };

  return (
    <div className={`min-h-screen bg-white`}>
      <Button type="primary" onClick={() => setShow(true)}>
        打开手写输入
      </Button>
      <HandwritingModal
        open={show}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
        title="手写菜名"
        placeholder="请输入菜品名称"
      />
    </div>
  );
};

export default Home;
