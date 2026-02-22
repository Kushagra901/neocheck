import toast from 'react-hot-toast';

export const showToast = {
  success: (message) => toast.success(message, {
    icon: '✅',
    style: {
      background: 'var(--surface)',
      color: 'var(--success)',
    }
  }),
  
  error: (message) => toast.error(message, {
    icon: '❌',
    style: {
      background: 'var(--surface)',
      color: 'var(--danger)',
    }
  }),
  
  loading: (message) => toast.loading(message, {
    icon: '⏳',
  }),
  
  promise: async (promise, messages) => {
    return toast.promise(promise, {
      loading: messages.loading || 'Loading...',
      success: messages.success || 'Success!',
      error: messages.error || 'Error occurred',
    });
  }
};