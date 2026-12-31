import { useState } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import Field from '../components/Field';
import Loading from '../components/Loading';
import { validateAccount } from '../lib/validate';
import { useStore } from '../StoreContext';

const TEXT = {
  login: { title: 'Log in', button: 'Log in', busy: 'Logging in…' },
  signup: { title: 'Create account', button: 'Create account', busy: 'Creating your account…' },
  reset: { title: 'Reset password', button: 'Send reset link', busy: 'Sending…' },
};
const textLink = 'inline-flex min-h-11 items-center font-semibold text-accent hover:text-accent-dark';

export default function Login() {
  const { user, backend } = useStore();
  const [params] = useSearchParams();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  if (user === undefined) return <Loading />;
  if (user && !busy) return <Navigate to={params.get('next') || (user.admin ? '/admin' : '/account')} replace />;

  const errors = tried ? validateAccount(form, mode) : {};
  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const switchTo = (next) => {
    setMode(next);
    setTried(false);
    setError('');
    setNotice('');
  };

  const attempt = async (work) => {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await work();
    } catch (e) {
      setError(e.message);
    }
    setBusy(false);
  };
  const submit = (e) => {
    e.preventDefault();
    const first = Object.keys(validateAccount(form, mode))[0];
    if (first) {
      setTried(true);
      e.currentTarget.elements[first].focus();
      return;
    }
    const email = form.email.trim();
    attempt(async () => {
      if (mode === 'login') await backend.signIn({ email, password: form.password });
      if (mode === 'signup') await backend.signUp({ name: form.name.trim(), email, password: form.password });
      if (mode === 'reset') {
        await backend.resetPassword(email);
        setNotice('If this email has an account, a reset link is on its way. Check the spam folder too.');
      }
    });
  };

  return (
    <div className="wrap max-w-md pt-8 sm:pt-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">{TEXT[mode].title}</h1>
      {params.get('next') && mode !== 'reset' && <p className="mt-3 text-stone-600">Log in or create an account to continue.</p>}
      <form onSubmit={submit} noValidate className="card mt-8 space-y-5 p-5 sm:p-8">
        {mode === 'signup' && <Field id="name" label="Full name" autoComplete="name" maxLength={200} value={form.name} onChange={change} error={errors.name} />}
        <Field id="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={change} error={errors.email} />
        {mode !== 'reset' && (
          <Field id="password" label="Password" type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={form.password} onChange={change} error={errors.password} />
        )}
        {error && <p role="alert" className="font-medium text-accent">{error}</p>}
        {notice && <p role="status" className="font-medium">{notice}</p>}
        <button type="submit" disabled={busy} className="btn btn-primary w-full">{busy ? TEXT[mode].busy : TEXT[mode].button}</button>
      </form>
      <div className="mt-4 flex flex-wrap justify-between gap-x-6">
        {mode === 'login' ? (
          <>
            <button type="button" className={textLink} onClick={() => switchTo('signup')}>Create an account</button>
            <button type="button" className={textLink} onClick={() => switchTo('reset')}>Forgot password?</button>
          </>
        ) : (
          <button type="button" className={textLink} onClick={() => switchTo('login')}>Back to log in</button>
        )}
      </div>
      {backend.demo && (
        <div className="mt-6 rounded-3xl bg-stone-50 p-5">
          <p className="font-semibold">Demo mode</p>
          <p className="mb-4 mt-1 text-sm text-stone-600">Accounts and orders stay in this browser. Use a made-up password.</p>
          <button type="button" className="btn btn-quiet w-full" onClick={() => attempt(backend.signInAsDemoAdmin)}>Open as demo admin</button>
        </div>
      )}
    </div>
  );
}
