import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { login } from '../services/api';

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    password: '',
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

    try {
      setLoading(true);

      const response = await login(form);

      localStorage.setItem('token', response.token);

      toast.success('Berhasil Login');

      navigate('/dashboard');
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message || 'Username atau password salah.',
      );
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

        <p className='text-center text-gray-500 mt-2'>Login ke akun Anda</p>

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

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-[#0F4C75] hover:bg-[#155d8b] text-white rounded-lg py-3 transition duration-200'
          >
            {loading ? 'Loading...' : 'Login'}
          </button>
        </form>

        <p className='text-center mt-7 text-sm'>
          Belum punya akun?
          <Link to='/register' className='ml-2 font-semibold text-[#0F4C75]'>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
