function TaskDetailModal({
  isOpen,
  task,
  onClose,
  onEdit,
  onDelete,
  onComplete,
}) {
  if (!isOpen || !task) return null;

  return (
    <div className='fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4 animate-fade-in'>
      <div className='bg-white rounded-xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col'>
        {/* Header Modal */}
        <div className='flex justify-between items-center p-6 shadow-lg bg-gray-50'>
          <div>
            <h2 className='text-xl font-bold text-gray-800'>Detail Tugas</h2>
          </div>

          <button
            onClick={onClose}
            className='text-gray-400 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition text-lg'
          >
            ✕
          </button>
        </div>

        {/* Konten */}
        <div className='p-6 space-y-6 overflow-y-auto max-h-[70vh]'>
          {/* Judul */}
          <div>
            <p className='text-xs font-bold uppercase tracking-wider text-gray-400 mb-1'>
              Judul Tugas
            </p>

            <p className='text-lg font-bold'>{task.title}</p>
          </div>

          {/* Deskripsi */}
          <div>
            <p className='text-xs font-bold uppercase tracking-wider text-gray-400 mb-1'>
              Deskripsi
            </p>

            <p className='text-base font-medium bg-gray-50 p-3 rounded-lg shadow-lg whitespace-pre-line min-h-15'>
              {task.description || 'Tidak ada deskripsi untuk tugas ini.'}
            </p>
          </div>

          {/* Informasi */}
          <div className='grid grid-cols-2 gap-4 pt-2'>
            <div className='shadow-lg p-3 rounded-lg bg-gray-50'>
              <p className='text-xs font-bold text-gray-500 uppercase mb-1'>
                Tingkat Kesulitan
              </p>

              <p className='text-base font-bold'>{task.difficulty} / 5</p>
            </div>

            <div className='shadow-lg p-3 rounded-lg bg-gray-50'>
              <p className='text-xs font-bold text-gray-500 uppercase mb-1'>
                Skor Prioritas
              </p>

              <p className='text-base font-bold'>{task.priority_score}</p>
            </div>

            <div className='shadow-lg p-3 rounded-lg bg-gray-50'>
              <p className='text-xs font-bold text-gray-500 uppercase mb-1'>
                Estimasi Awal Pengguna
              </p>

              <p className='text-base font-bold'>
                {task.user_estimated_time
                  ? `${task.user_estimated_time} menit`
                  : '— (Cold Start)'}
              </p>
            </div>

            <div className='shadow-lg p-3 rounded-lg bg-gray-50'>
              <p className='text-xs font-bold text-gray-500 uppercase mb-1'>
                Prediksi Durasi (ML)
              </p>

              <p className='text-base font-bold'>{task.predicted_time} menit</p>
            </div>

            <div className='shadow-lg p-3 rounded-lg bg-gray-50'>
              <p className='text-xs font-bold text-gray-500 uppercase mb-1'>
                Sumber Estimasi
              </p>

              <span
                className={`inline-block text-xs font-semibold px-2 py-1 rounded-md mt-1 ${
                  task.prediction_source === 'user'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                {task.prediction_source === 'user'
                  ? 'Estimasi Pengguna'
                  : 'Euclidean'}
              </span>
            </div>

            <div className='shadow-lg p-3 rounded-lg bg-gray-50'>
              <p className='text-xs font-bold text-gray-500 uppercase mb-1'>
                Tenggat Waktu
              </p>

              <p className='text-sm font-medium text-gray-800'>
                {task.deadline ? task.deadline.slice(0, 10) : '—'}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className='grid grid-cols-3 gap-3 p-6 shadow-lg bg-gray-50'>
          <button
            onClick={() => {
              onEdit(task);
              onClose();
            }}
            className='bg-[#0F4C75] hover:bg-blue-700 text-white rounded-lg py-2.5 font-medium transition shadow-sm'
          >
            Edit
          </button>

          <button
            onClick={() => {
              onComplete(task);
              onClose();
            }}
            className='bg-green-800 hover:bg-green-700 text-white rounded-lg py-2.5 font-medium transition shadow-sm'
          >
            Selesai
          </button>

          <button
            onClick={() => {
              onDelete(task.id);
              onClose();
            }}
            className='bg-red-800 hover:bg-red-700 text-white rounded-lg py-2.5 font-medium transition shadow-sm'
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskDetailModal;
