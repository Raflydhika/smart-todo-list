import { useEffect, useState } from 'react';

function TaskModalForm({
  onCreateTask,
  onUpdateTask,
  editingTask,
  setEditingTask,
}) {
  const initialForm = {
    title: '',
    description: '',
    difficulty: 1,
    user_estimated_time: '',
    deadline: '',
  };

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || '',
        description: editingTask.description || '',
        difficulty: editingTask.difficulty || 1,
        user_estimated_time: editingTask.user_estimated_time || '',
        deadline: editingTask.deadline ? editingTask.deadline.slice(0, 10) : '',
      });
    } else {
      setFormData(initialForm);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        difficulty: Number(formData.difficulty),

        user_estimated_time:
          formData.user_estimated_time === ''
            ? null
            : Number(formData.user_estimated_time),

        deadline: formData.deadline === '' ? null : formData.deadline,
      };
      if (editingTask) {
        await onUpdateTask(payload);

        setEditingTask(null);
      } else {
        await onCreateTask(payload);
      }

      setFormData(initialForm);
    } catch (error) {
      console.error(error);

      alert(editingTask ? 'Gagal memperbarui task.' : 'Gagal membuat task.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setFormData(initialForm);
  };

  return (
    <div className='bg-white rounded-xl shadow-md p-6'>
      <h2 className='text-2xl font-bold mb-6'>
        {editingTask ? 'Edit Tugas' : 'Tambah Tugas'}
      </h2>

      <form onSubmit={handleSubmit} className='space-y-5'>
        {/* Title */}
        <div>
          <label className='block mb-2 font-medium'>Judul</label>

          <input
            type='text'
            name='title'
            required
            value={formData.title}
            onChange={handleChange}
            className='w-full border rounded-lg p-3'
          />
        </div>

        {/* Description */}
        <div>
          <label className='block mb-2 font-medium'>Deskripsi</label>

          <textarea
            rows='3'
            name='description'
            value={formData.description}
            onChange={handleChange}
            className='w-full border rounded-lg p-3'
          />
        </div>

        {/* Difficulty */}
        <div>
          <label className='block mb-2 font-medium'>
            Tingkat Kesulitan Skala (1-5)
          </label>

          <select
            name='difficulty'
            value={formData.difficulty}
            onChange={handleChange}
            className='w-full border rounded-lg p-3'
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>

        {/* Estimated Time */}
        <div>
          <label className='block mb-2 font-medium'>
            Estimasi Durasi (Menit)
          </label>

          <input
            type='number'
            min='1'
            name='user_estimated_time'
            value={formData.user_estimated_time}
            onChange={handleChange}
            placeholder='Opsional (akan diperkirakan menggunakan Euclidean)'
            className='w-full border rounded-lg p-3'
          />
        </div>

        {/* Deadline */}
        <div>
          <label className='block mb-2 font-medium'>Tenggat Waktu</label>

          <input
            type='date'
            name='deadline'
            value={formData.deadline}
            onChange={handleChange}
            className='w-full border rounded-lg p-3'
          />
        </div>

        {/* Button */}
        <div className='flex gap-3'>
          <button
            type='submit'
            disabled={loading}
            className='flex-1 bg-[#0F4C75] hover:bg-blue-700 text-white py-3 rounded-lg transition'
          >
            {loading
              ? editingTask
                ? 'Memperbarui...'
                : 'Menambahkan...'
              : editingTask
                ? 'Memperbarui Tugas'
                : 'Tambah Tugas'}
          </button>

          {editingTask && (
            <button
              type='button'
              onClick={handleCancelEdit}
              className='flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg transition'
            >
              Batal
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default TaskModalForm;
