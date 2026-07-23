import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { register } from '../services/api';

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    password: '',
    confirmPassword: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error('Konfirmasi password tidak sesuai.');
      return;
    }

    try {
      setLoading(true);

      await register({
        username: form.username,
        password: form.password,
      });

      toast.success('Registrasi berhasil.');

      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registrasi gagal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-[#0F4C75] flex items-center justify-center px-5 py-8'>
      <div className='w-full max-w-md bg-white rounded-xl shadow-xl p-8 md:p-10'>
        <h1 className='text-3xl md:text-4xl font-bold text-center text-[#0F4C75]'>
          Smart To-Do List
        </h1>

        <p className='text-center text-gray-500 mt-2'>Buat akun baru</p>

        <form onSubmit={handleSubmit} className='space-y-6 mt-8'>
          <div>
            <label className='block text-sm font-medium mb-2'>Username</label>

            <input
              type='text'
              name='username'
              value={form.username}
              onChange={handleChange}
              className='w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#0F4C75]'
              required
            />
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>Password</label>

            <input
              type='password'
              name='password'
              value={form.password}
              onChange={handleChange}
              className='w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#0F4C75]'
              required
            />
          </div>

          <div>
            <label className='block text-sm font-medium mb-2'>
              Konfirmasi Password
            </label>

            <input
              type='password'
              name='confirmPassword'
              value={form.confirmPassword}
              onChange={handleChange}
              className='w-full rounded-lg border px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#0F4C75]'
              required
            />
          </div>

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-[#0F4C75] hover:bg-[#155d8b] text-white rounded-lg py-3 transition duration-200'
          >
            {loading ? 'Loading...' : 'Register'}
          </button>
        </form>

        <p className='text-center mt-7 text-sm'>
          Sudah punya akun?
          <Link to='/login' className='ml-2 font-semibold text-[#0F4C75]'>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
