import TasksCard from './TasksCard';

function TaskList({ tasks, loading, error, onDetail }) {
  // Loading State
  if (loading) {
    return (
      <div className='bg-white rounded-xl shadow-md p-10 text-center'>
        <p className='text-gray-500 text-lg'>Memuat tugas...</p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className='bg-red-100 border border-red-300 rounded-xl p-6'>
        <p className='text-red-600 font-medium'>{error}</p>
      </div>
    );
  }

  // Empty State
  if (tasks.length === 0) {
    return (
      <div className='bg-white rounded-xl shadow-md p-10 text-center'>
        <h2 className='text-xl font-semibold text-gray-700'>Belum Ada Tugas</h2>

        <p className='text-gray-500 mt-2'>
          Silakan tambahkan tugas pertama Anda.
        </p>
      </div>
    );
  }

  // Task List
  return (
    <div className='grid gap-5'>
      {tasks.map((task) => (
        <TasksCard key={task.id} task={task} onDetail={onDetail} />
      ))}
    </div>
  );
}

export default TaskList;
