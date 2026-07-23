import HistoryCard from './HistoryCard';

function HistoryList({ histories }) {
  if (!histories.length) {
    return (
      <div className='text-center py-20 text-gray-500'>
        Belum ada riwayat task.
      </div>
    );
  }

  return (
    <div className='grid gap-5'>
      {histories.map((history) => (
        <HistoryCard key={history.id} history={history} />
      ))}
    </div>
  );
}

export default HistoryList;
