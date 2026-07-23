import { useState } from 'react';

const CompleteTaskModal = ({ isOpen, task, onClose, onSubmit }) => {
  const [actualDuration, setActualDuration] = useState('');
  const [error, setError] = useState('');

  if (!isOpen || !task) {
    return null;
  }

  const handleClose = () => {
    setActualDuration('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');

    if (!actualDuration || Number(actualDuration) <= 0) {
      setError('Masukkan durasi sebenarnya.');
      return;
    }

    await onSubmit(task.id, Number(actualDuration));

    setActualDuration('');
  };

  return (
    <div className='fixed inset-0 bg-black/40 flex items-center justify-center z-50'>
      <div className='bg-white rounded-xl shadow-lg w-full max-w-md p-6'>
        {/* Header */}

        <h2 className='text-2xl font-bold'>Selesaikan Tugas</h2>

        <p className='text-gray-500 mt-2'>
          Masukkan durasi sebenarnya setelah task selesai.
        </p>

        {/* Task Information */}

        <div className='mt-5 p-4 bg-gray-50 rounded-lg'>
          <h3 className='font-semibold'>{task.title}</h3>

          <p className='text-sm text-gray-500 mt-1'>
            {task.description || 'Tidak ada deskripsi.'}
          </p>

          <div className='grid grid-cols-2 gap-3 mt-4'>
            <div>
              <p className='text-xs text-gray-500'>Tingkat Kesulitan</p>

              <p className='font-medium'>{task.difficulty}/5</p>
            </div>

            <div>
              <p className='text-xs text-gray-500'>Skor Prioritas</p>

              <p className='font-medium'>{task.priority_score}/10</p>
            </div>

            <div className='col-span-2'>
              <p className='text-xs text-gray-500'>Estimasi Pengguna</p>

              <p className='font-medium'>
                {task.user_estimated_time
                  ? `${task.user_estimated_time} menit`
                  : 'Cold Start'}
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div className='mt-5 rounded-lg bg-red-100 border border-red-300 text-red-700 px-4 py-2'>
            {error}
          </div>
        )}
        {/* Form */}

        <form onSubmit={handleSubmit} className='mt-6'>
          <label className='block mb-2 font-medium'>
            Durasi Aktual (Menit)
          </label>

          <input
            type='number'
            min={1}
            placeholder='Contoh: 60'
            value={actualDuration}
            onChange={(e) => setActualDuration(e.target.value)}
            className='w-full border rounded-lg px-3 py-2'
          />

          <div className='flex justify-end gap-3 mt-6'>
            <button
              type='button'
              onClick={handleClose}
              className='shadow-lg rounded-lg px-5 py-2 hover:bg-gray-400'
            >
              Batal
            </button>

            <button
              type='submit'
              className='bg-green-800 hover:bg-green-700 text-white rounded-lg px-5 py-2'
            >
              Selesai
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompleteTaskModal;
