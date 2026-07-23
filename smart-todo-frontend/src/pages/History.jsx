import { useEffect, useState } from 'react';
import {
  getTaskHistory,
  deleteHistory,
  deleteAllHistory,
} from '../services/api';
import toast from 'react-hot-toast';

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      setLoading(true);

      const response = await getTaskHistory();

      setHistory(response.dataHistory || []);
    } catch (err) {
      console.error(err);

      toast.error('Gagal mengambil riwayat.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleDeleteHistory = async (id) => {
    if (!window.confirm('Yakin ingin menghapus riwayat ini?')) return;

    try {
      await deleteHistory(id);

      toast.success('Riwayat berhasil dihapus.');

      fetchHistory();
    } catch (err) {
      console.error(err);

      toast.error('Gagal menghapus riwayat.');
    }
  };

  const handleDeleteAllHistory = async () => {
    if (!window.confirm('Yakin ingin menghapus seluruh riwayat tugas?')) return;

    try {
      await deleteAllHistory();

      toast.success('Seluruh riwayat berhasil dihapus.');

      fetchHistory();
    } catch (err) {
      console.error(err);

      toast.error('Gagal menghapus seluruh riwayat.');
    }
  };

  if (loading) {
    return <p>Memuat Riwayat...</p>;
  }

  return (
    <div className='space-y-6'>
      {/* Header */}
      <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-bold'>Riwayat Tugas</h1>

          <p className='text-gray-500 mt-1'>
            Seluruh tugas yang telah berhasil diselesaikan.
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={handleDeleteAllHistory}
            className='bg-red-700 hover:bg-red-600 text-white px-5 py-3 rounded-lg transition shadow'
          >
            Hapus Semua Riwayat
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className='bg-white rounded-xl shadow p-6'>
          Belum ada riwayat tugas.
        </div>
      ) : (
        history.map((task) => (
          <div
            key={task.id}
            className='bg-white rounded-xl shadow p-6 border border-gray-100'
          >
            <div className='flex justify-between items-start gap-4'>
              <div>
                <h2 className='text-xl font-bold'>{task.title}</h2>

                <p className='text-gray-500 mt-2'>
                  {task.description || 'Tidak ada deskripsi.'}
                </p>
              </div>

              <button
                onClick={() => handleDeleteHistory(task.id)}
                className='bg-red-700 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition'
              >
                Hapus
              </button>
            </div>

            <div className='mt-6 grid md:grid-cols-2 gap-y-3'>
              <p>
                Tingkat Kesulitan :<strong> {task.difficulty}</strong>
              </p>

              <p>
                Priority Score :<strong> {task.priority_score}</strong>
              </p>

              <p>
                Estimasi Pengguna :
                <strong>
                  {' '}
                  {task.user_estimated_time
                    ? `${task.user_estimated_time} menit`
                    : '-'}
                </strong>
              </p>

              <p>
                Prediksi Machine Learning :
                <strong>
                  {' '}
                  {task.predicted_time ? `${task.predicted_time} menit` : '-'}
                </strong>
              </p>

              <p>
                Waktu Aktual :
                <strong>
                  {' '}
                  {task.actual_time ? `${task.actual_time} menit` : '-'}
                </strong>
              </p>

              <p>
                Diselesaikan :
                <strong>
                  {' '}
                  {new Date(task.completed_at).toLocaleString('id-ID', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </strong>
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default History;
