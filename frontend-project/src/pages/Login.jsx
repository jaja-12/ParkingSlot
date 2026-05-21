import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CarFront, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react';
import api from '../api';
import Alert from '../components/Alert';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = 'w-full rounded-2xl border border-slate-200 bg-white px-12 py-3.5 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10';

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0f2fe,transparent_32%),linear-gradient(135deg,#f8fafc_0%,#eef2ff_48%,#ecfeff_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl items-center justify-center">
        <section className="grid w-full overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 shadow-2xl shadow-slate-200/80 backdrop-blur-xl lg:grid-cols-[1.05fr_0.95fr]">
          <div className="hidden min-h-[620px] flex-col justify-between bg-slate-950 p-10 text-white lg:flex">
            <div>
              <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400 to-cyan-400 text-slate-950">
                  <CarFront className="h-6 w-6" />
                </span>
                <div>
                  <div className="text-lg font-black leading-tight">SmartPark</div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-cyan-200">PSSMS</div>
                </div>
              </div>

              <div className="mt-20 max-w-md">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">Parking management</p>
                <h1 className="mt-5 text-5xl font-black leading-tight tracking-tight">
                  Control entries, exits, slots, and daily revenue.
                </h1>
                <p className="mt-5 text-base leading-7 text-slate-300">
                  A clean operations dashboard for managing vehicle flow and payment records in real time.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {['Live slots', 'Secure login', 'Daily reports'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                  <ShieldCheck className="h-5 w-5 text-cyan-200" />
                  <div className="mt-3 text-sm font-semibold">{item}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex min-h-[620px] items-center justify-center px-5 py-10 sm:px-8 lg:px-12">
            <div className="w-full max-w-md">
              <div className="mb-8 text-center lg:text-left">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 lg:mx-0">
                  <CarFront className="h-8 w-8" />
                </div>
                <h2 className="text-3xl font-black tracking-tight text-slate-950">Welcome back</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Sign in to continue to the SmartPark dashboard.
                </p>
              </div>

              {error ? (
                <div className="mb-5">
                  <Alert variant="error" title="Login failed" onClose={() => setError('')}>
                    {error}
                  </Alert>
                </div>
              ) : null}

              <form onSubmit={handleLogin} className="space-y-5">
                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-700">Username</span>
                  <div className="relative">
                    <UserRound className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      className={inputClass}
                      value={username}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (/^[a-zA-Z0-9]*$/.test(val)) setUsername(val);
                      }}
                      placeholder="Enter username"
                      autoComplete="username"
                      required
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-700">Password</span>
                  <div className="relative">
                    <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      className={inputClass}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      autoComplete="current-password"
                      required
                    />
                  </div>
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-3.5 text-base font-black text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? 'Signing in...' : 'Sign in'}
                </button>
              </form>

              <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-center text-sm text-slate-600">
                <span className="font-bold text-slate-800">Demo credentials</span>
                <div className="mt-2 flex flex-col justify-center gap-1 sm:flex-row sm:gap-3">
                  <span>Username: <span className="font-mono font-bold text-slate-900">admin</span></span>
                  <span className="hidden text-slate-300 sm:inline">|</span>
                  <span>Password: <span className="font-mono font-bold text-slate-900">admin123</span></span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Login;
