function HistoryCard({ history }) {
  return (
    <div className='bg-white rounded-xl shadow p-5 border'>
      <h3 className='font-bold text-lg'>{history.title}</h3>

      <p className='text-gray-500 mt-2'>Difficulty : {history.difficulty}</p>

      <p>Estimasi User : {history.user_estimated_time} menit</p>

      <p>Prediksi ML : {history.predicted_time} menit</p>

      <p>Aktual : {history.actual_time} menit</p>

      <p className='text-sm text-green-600 mt-2'>
        Selesai : {new Date(history.completed_at).toLocaleString()}
      </p>
    </div>
  );
}

export default HistoryCard;
