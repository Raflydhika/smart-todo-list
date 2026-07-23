import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Menu } from 'lucide-react';

import Sidebar from '../components/Sidebar';
import TaskModalForm from '../components/TaskModalForm';
import TaskList from '../components/TaskList';
import CompleteTaskModal from '../components/CompleteTasksModal';
import TaskDetailModal from '../components/TaskDetailModal';

import HomeDashboard from './HomeDashboard';
import History from './History';

import {
  getTasks,
  getSortedTasks,
  getTaskHistory,
  createTask,
  editTask,
  completeTask,
  deleteTask,
} from '../services/api';

function Dashboard() {
  const navigate = useNavigate();

  // Navigasi
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [user, setUser] = useState(null);

  // State
  const [tasks, setTasks] = useState([]);
  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [editingTask, setEditingTask] = useState(null);
  const [sortMode, setSortMode] = useState('default');

  // Complete Modal
  const [selectedTask, setSelectedTask] = useState(null);
  const [isCompleteModalOpen, setIsCompleteModalOpen] = useState(false);

  // Detail Modal
  const [selectedDetailTask, setSelectedDetailTask] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load Data
  const loadTasks = async () => {
    try {
      setLoading(true);

      const response =
        sortMode === 'priority' ? await getSortedTasks() : await getTasks();

      setTasks(response.dataTask || []);

      setError('');
    } catch (err) {
      console.error(err);

      setError('Gagal mengambil data task.');
    } finally {
      setLoading(false);
    }
  };

  const loadHistory = async () => {
    try {
      const response = await getTaskHistory();

      setHistory(response.dataHistory || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    const savedUser = localStorage.getItem('user');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    loadTasks();
    loadHistory();
  }, [sortMode]);

  // CRUD
  const handleCreateTask = async (taskData) => {
    try {
      await createTask(taskData);

      await loadTasks();

      toast.success('Data task berhasil dibuat!');
    } catch (err) {
      console.error(err);

      toast.error(err.response?.data?.message || 'Gagal membuat task.');
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      await editTask(editingTask.id, taskData);

      setEditingTask(null);

      await loadTasks();

      toast.success('Data task berhasil diperbarui!');
    } catch (err) {
      console.error(err);

      toast.error(
        err.response?.data?.message || err.message || 'Gagal memperbarui task.',
      );
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Yakin ingin menghapus task ini?')) return;

    try {
      await deleteTask(id);

      closeTaskDetail();

      await loadTasks();

      toast.success('Data task berhasil dihapus!');
    } catch (err) {
      console.error(err);

      toast.error(err.response?.data?.message || 'Gagal menghapus task.');
    }
  };

  // Edit
  const handleEdit = (task) => {
    closeTaskDetail();

    closeCompleteModal();

    setActiveMenu('tasks');

    setEditingTask(task);
  };

  // Detail Modal
  const openTaskDetail = (task) => {
    setSelectedDetailTask(task);
    setIsDetailModalOpen(true);
  };

  const closeTaskDetail = () => {
    setSelectedDetailTask(null);
    setIsDetailModalOpen(false);
  };

  // Complete Modal
  const openCompleteModal = (task) => {
    closeTaskDetail();

    setSelectedTask(task);
    setIsCompleteModalOpen(true);
  };

  const closeCompleteModal = () => {
    setSelectedTask(null);
    setIsCompleteModalOpen(false);
  };

  const handleCompleteTask = async (taskId, actualDuration) => {
    try {
      await completeTask(taskId, actualDuration);

      closeCompleteModal();

      await loadTasks();
      await loadHistory();

      toast.success('Data task berhasil diselesaikan!');
    } catch (err) {
      console.error(err);

      toast.error(err.response?.data?.message || 'Gagal menyelesaikan task.');
    }
  };

  return (
    <div className='min-h-screen flex bg-gray-100'>
      <Sidebar
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        user={user}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className='flex-1 p-4 md:p-6 lg:p-8 overflow-x-hidden'>
        {/* Header Mobile */}
        <div className='lg:hidden flex items-center justify-between mb-6 bg-white rounded-lg shadow px-4 py-3'>
          <button
            onClick={() => setSidebarOpen(true)}
            className='text-[#0F4C75]'
          >
            <Menu size={30} />
          </button>

          <h1 className='font-bold text-lg text-[#0F4C75]'>Smart To-Do List</h1>

          {/* Spacer */}
          <div className='w-8' />
        </div>

        {activeMenu === 'dashboard' && (
          <HomeDashboard user={user} tasks={tasks} history={history} />
        )}

        {activeMenu === 'tasks' && (
          <>
            <TaskModalForm
              onCreateTask={handleCreateTask}
              onUpdateTask={handleUpdateTask}
              editingTask={editingTask}
              setEditingTask={setEditingTask}
            />

            <div className='mt-8'>
              {/* Sorting */}
              <div className='flex items-center gap-3 mb-5'>
                <span className='font-medium text-gray-700'>Urutkan :</span>

                <button
                  onClick={() => setSortMode('default')}
                  className={`px-4 py-2 rounded-lg transition ${
                    sortMode === 'default'
                      ? 'bg-[#0F4C75] text-white'
                      : 'bg-white border border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  Semua Tugas
                </button>

                <button
                  onClick={() => setSortMode('priority')}
                  className={`px-4 py-2 rounded-lg transition ${
                    sortMode === 'priority'
                      ? 'bg-[#0F4C75] text-white'
                      : 'bg-white border border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  Prioritas
                </button>
              </div>

              <TaskList
                tasks={tasks}
                loading={loading}
                error={error}
                onDetail={openTaskDetail}
              />
            </div>
          </>
        )}

        {activeMenu === 'history' && <History />}
      </main>

      <TaskDetailModal
        isOpen={isDetailModalOpen}
        task={selectedDetailTask}
        onClose={closeTaskDetail}
        onEdit={handleEdit}
        onDelete={handleDeleteTask}
        onComplete={openCompleteModal}
      />

      <CompleteTaskModal
        isOpen={isCompleteModalOpen}
        task={selectedTask}
        onClose={closeCompleteModal}
        onSubmit={handleCompleteTask}
      />
    </div>
  );
}

export default Dashboard;
