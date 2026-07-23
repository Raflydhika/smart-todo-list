function HomeDashboard({ tasks = [], history = [] }) {
  const totalTask = tasks.length;
  const totalCompleted = history.length;

  const totalEstimated = tasks.reduce((sum, task) => {
    const isManualInput = task.prediction_source === 'user';

    return sum + (isManualInput ? Number(task.user_estimated_time || 0) : 0);
  }, 0);

  const systemPatchedCount = tasks.filter(
    (task) => task.prediction_source === 'euclidean',
  ).length;

  const totalPrediction = tasks.reduce(
    (sum, task) => sum + Number(task.predicted_time || 0),
    0,
  );

  const totalActual = history.reduce(
    (sum, task) => sum + Number(task.actual_time || 0),
    0,
  );

  return (
    <div className='p-1'>
      {/* Header */}
      <div className='mb-10'>
        <h1 className='text-4xl font-bold'>Dashboard</h1>

        <p className='text-gray-500 mt-2'>Smart-To-Do Analytics System</p>
      </div>

      {/* TUGAS AKTIF */}
      <div className='mb-5'>
        <h2 className='text-lg font-bold tracking-wide text-gray-700 uppercase'>
          Tugas Aktif
        </h2>

        <div className='h-1 bg-[#0F4C75] rounded-full mt-2 w-full' />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {/* Total Task */}
        <div className='bg-white rounded-2xl shadow-md p-6 border border-gray-100'>
          <p className='text-gray-500 text-sm uppercase font-medium tracking-wider'>
            Total Tugas Aktif
          </p>

          <div className='flex items-end justify-between mt-5'>
            <h1 className='text-5xl font-bold'>{totalTask}</h1>

            {systemPatchedCount > 0 && (
              <span className='text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full'>
                {systemPatchedCount} Euclidean Patch
              </span>
            )}
          </div>
        </div>

        {/* Estimasi User */}
        <div className='bg-white rounded-2xl shadow-md p-6 border border-gray-100'>
          <p className='text-gray-500 text-sm uppercase font-medium tracking-wider'>
            Akumulasi Estimasi Manual
          </p>

          <h1 className='text-5xl font-bold mt-5'>
            {totalEstimated}

            <span className='text-xl text-gray-400 ml-2 font-normal'>
              menit
            </span>
          </h1>
        </div>
      </div>

      {/* Prediksi ML */}
      <div className='mt-6'>
        <div className='bg-white rounded-2xl shadow-md border border-indigo-100 p-6'>
          <p className='text-gray-500 text-sm uppercase font-medium tracking-wider'>
            Akumulasi Prediksi Machine Learning
          </p>

          <h1 className='text-5xl font-bold mt-5'>
            {Math.round(totalPrediction)}

            <span className='text-xl text-gray-400 ml-2 font-normal'>
              menit
            </span>
          </h1>
        </div>
      </div>

      {/* TUGAS SELESAI */}
      <div className='mt-12 mb-5'>
        <h2 className='text-lg font-bold tracking-wide text-gray-700 uppercase'>
          Tugas Selesai
        </h2>

        <div className='h-1 bg-green-700 rounded-full mt-2 w-full' />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {/* Total Completed */}

        <div className='bg-white rounded-2xl shadow-md p-6 border border-gray-100'>
          <p className='text-gray-500 text-sm uppercase font-medium tracking-wider'>
            Total Tugas Selesai
          </p>

          <h1 className='text-5xl font-bold mt-5'>{totalCompleted}</h1>
        </div>

        {/* Actual */}

        <div className='bg-white rounded-2xl shadow-md p-6 border border-green-100'>
          <p className='text-gray-500 text-sm uppercase font-medium tracking-wider'>
            Akumulasi Durasi Aktual
          </p>

          <h1 className='text-5xl font-bold mt-5'>
            {totalActual}

            <span className='text-xl text-gray-400 ml-2 font-normal'>
              menit
            </span>
          </h1>
        </div>
      </div>
    </div>
  );
}

export default HomeDashboard;
