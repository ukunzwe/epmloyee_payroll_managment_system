import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FiMail, FiKey, FiLock, FiCheckCircle, FiArrowLeft, FiShield } from 'react-icons/fi';

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayOtp, setDisplayOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGetOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/forgot-password', { username });
      setDisplayOtp(res.data.otp);
      toast.success('OTP generated');
      setStep(2);
    } catch {
      // handled
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/verify-otp', { username, otp });
      toast.success('OTP verified');
      setStep(3);
    } catch {
      // handled
    } finally {
      setLoading(false);
    }
  };

  const validateStrongPassword = (password) => {
    if (password.length < 8) return 'At least 8 characters';
    if (!/[A-Z]/.test(password)) return 'An uppercase letter';
    if (!/[a-z]/.test(password)) return 'A lowercase letter';
    if (!/[0-9]/.test(password)) return 'A number';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return 'A special character';
    return null;
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    const pwError = validateStrongPassword(newPassword);
    if (pwError) {
      toast.error('Password must contain: ' + pwError);
      return;
    }
    setLoading(true);
    try {
      const res = await api.post('/auth/reset-password', { username, otp, newPassword });
      toast.success(res.data.message);
      setStep(4);
    } catch {
      // handled
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-darkblue-900 via-darkblue-800 to-darkblue-900 flex items-center justify-center px-3 watch:px-2 xs:px-4 sm:px-6">
      <div className="bg-white rounded-2xl watch:rounded-xl xs:rounded-xl sm:rounded-2xl shadow-xl w-full max-w-sm watch:max-w-[220px] xs:max-w-[280px] sm:max-w-sm p-5 watch:p-2.5 xs:p-3.5 sm:p-5 lg:p-8">
        <div className="text-center mb-5 watch:mb-2 xs:mb-3 sm:mb-4 lg:mb-6">
          <div className="w-10 h-10 watch:w-6 watch:h-6 xs:w-8 xs:h-8 sm:w-10 sm:h-10 bg-darkblue-600 rounded-xl watch:rounded-lg xs:rounded-lg flex items-center justify-center mx-auto mb-2 watch:mb-1 xs:mb-1.5 sm:mb-2">
            <FiShield size={20} className="text-white watch:w-3 watch:h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5" />
          </div>
          <h1 className="text-xl watch:text-sm xs:text-base sm:text-lg lg:text-2xl font-bold text-darkblue-800">Reset Password</h1>
          <p className="text-xs watch:text-[9px] xs:text-[10px] sm:text-xs lg:text-sm text-darkblue-300 mt-0.5">
            {step === 1 && 'Enter your username to get OTP'}
            {step === 2 && 'Check the OTP code below'}
            {step === 3 && 'Set a new password'}
            {step === 4 && 'All done!'}
          </p>
        </div>

        {step === 1 && (
          <form onSubmit={handleGetOtp} className="space-y-3 watch:space-y-1.5 xs:space-y-2 sm:space-y-3 lg:space-y-4">
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Username</label>
              <div className="relative">
                <FiMail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-darkblue-300 watch:w-2.5 watch:h-2.5 xs:w-3 xs:h-3" />
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required
                  className="input-field pl-8 watch:pl-6 xs:pl-7 sm:pl-8 watch:text-[9px] xs:text-[10px]"
                  placeholder="Enter your username" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
              <FiKey size={14} />
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-3 watch:space-y-1.5 xs:space-y-2 sm:space-y-3">
            {displayOtp && (
              <div className="bg-darkblue-50 border border-darkblue-200 rounded-xl p-3 watch:p-2 xs:p-2.5 sm:p-3 text-center">
                <p className="text-xs watch:text-[8px] xs:text-[9px] sm:text-xs text-darkblue-400 mb-1">Your OTP Code</p>
                <p className="text-2xl watch:text-sm xs:text-lg sm:text-xl lg:text-3xl font-bold text-darkblue-700 tracking-[0.3em] watch:tracking-[0.15em]">{displayOtp}</p>
                <p className="text-[10px] watch:text-[7px] xs:text-[8px] sm:text-[10px] text-darkblue-300 mt-1">Valid for 10 minutes</p>
              </div>
            )}
            <form onSubmit={handleVerifyOtp}>
              <div className="mb-3 watch:mb-1.5 xs:mb-2 sm:mb-3">
                <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Enter OTP</label>
                <div className="relative">
                  <FiKey size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-darkblue-300 watch:w-2.5 watch:h-2.5 xs:w-3 xs:h-3" />
                  <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} required
                    className="input-field pl-8 watch:pl-6 xs:pl-7 sm:pl-8 watch:text-[9px] xs:text-[10px]"
                    placeholder="Enter the OTP" />
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
                <FiCheckCircle size={14} />
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
            </form>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword} className="space-y-3 watch:space-y-1.5 xs:space-y-2 sm:space-y-3 lg:space-y-4">
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">New Password</label>
              <div className="relative">
                <FiLock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-darkblue-300 watch:w-2.5 watch:h-2.5 xs:w-3 xs:h-3" />
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required minLength={8}
                  className="input-field pl-8 watch:pl-6 xs:pl-7 sm:pl-8 watch:text-[9px] xs:text-[10px]"
                  placeholder="Min. 8 characters" />
              </div>
            </div>
            <div>
              <label className="block text-xs watch:text-[8px] xs:text-[9px] sm:text-xs font-medium text-darkblue-600 mb-0.5">Confirm Password</label>
              <div className="relative">
                <FiLock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-darkblue-300 watch:w-2.5 watch:h-2.5 xs:w-3 xs:h-3" />
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required
                  className="input-field pl-8 watch:pl-6 xs:pl-7 sm:pl-8 watch:text-[9px] xs:text-[10px]"
                  placeholder="Confirm password" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
              <FiLock size={14} />
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        )}

        {step === 4 && (
          <div className="text-center space-y-3 watch:space-y-1.5 xs:space-y-2 sm:space-y-3">
            <div className="bg-darkblue-50 border border-darkblue-200 rounded-xl p-4 watch:p-2.5 xs:p-3 sm:p-4">
              <div className="w-10 h-10 watch:w-6 watch:h-6 xs:w-8 xs:h-8 sm:w-10 sm:h-10 bg-darkblue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <FiCheckCircle size={20} className="text-white watch:w-3 watch:h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5" />
              </div>
              <p className="text-sm watch:text-xs xs:text-xs sm:text-sm font-semibold text-darkblue-700">Password Reset Successful!</p>
              <p className="text-xs watch:text-[9px] xs:text-[10px] sm:text-xs text-darkblue-300 mt-1">You can now login with your new password.</p>
            </div>
            <Link to="/login" className="btn-primary inline-flex items-center gap-2">
              <FiLock size={14} />
              Go to Login
            </Link>
          </div>
        )}

        <div className="mt-4 watch:mt-2 xs:mt-2.5 sm:mt-3 lg:mt-5 text-center">
          <Link to="/login" className="inline-flex items-center gap-1 text-xs watch:text-[8px] xs:text-[9px] sm:text-xs text-darkblue-300 hover:text-darkblue-600">
            <FiArrowLeft size={10} /> Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
