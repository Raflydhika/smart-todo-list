function TasksCard({ task, onDetail }) {
  const getDifficultyColor = (difficulty) => {
    const level = Number(difficulty);

    if (level <= 2) return 'bg-green-100 text-green-700';
    if (level <= 4) return 'bg-yellow-100 text-yellow-700';

    return 'bg-red-100 text-red-700';
  };

  return (
    <div
      onClick={() => onDetail(task)}
      className='bg-white rounded-xl shadow-md border border-gray-200 p-5 hover:shadow-lg transition cursor-pointer'
    >
      {/* Judul */}
      <h3 className='text-xl font-bold text-gray-800'>{task.title}</h3>

      {/* Deskripsi Singkat */}
      {task.description && (
        <p className='text-gray-500 mt-2 text-sm line-clamp-2'>
          {task.description}
        </p>
      )}

      {/* Difficulty */}
      <div className='mt-4'>
        <span
          className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(
            task.difficulty,
          )}`}
        >
          Difficulty {task.difficulty}/5
        </span>
      </div>

      {/* Informasi Ringkas */}
      <div className='mt-5 space-y-2 text-sm'>
        <p>
          <span className='font-semibold'>Priority Score :</span>{' '}
          {task.priority_score}
        </p>

        <p>
          <span className='font-semibold'>Prediksi ML :</span>{' '}
          {task.predicted_time ? `${task.predicted_time} menit` : '-'}
        </p>
      </div>

      {/* Petunjuk */}
      <div className='mt-6 border-t pt-3'>
        <p className='text-l font-semibold text-gray-700 text-center'>
          Klik kartu untuk melihat detail tugas
        </p>
      </div>
    </div>
  );
}

export default TasksCard;
