import React from 'react';
import { useApp } from '../../context/AppContext';
import Toast from './Toast';

const ToastContainer = () => {
  const { state, dispatch } = useApp();

  const handleCloseToast = (id) => {
    dispatch({
      type: 'REMOVE_NOTIFICATION',
      payload: id
    });
  };

  if (state.notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 max-w-sm w-full space-y-2">
      {state.notifications.map((notification) => (
        <Toast
          key={notification.id}
          notification={notification}
          onClose={handleCloseToast}
        />
      ))}
    </div>
  );
};

export default ToastContainer;