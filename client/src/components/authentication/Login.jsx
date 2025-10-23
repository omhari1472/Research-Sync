import { ArrowRight, Lock, Mail } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { loginUserApi } from './signupapi';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleInputs = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const loginUser = async (e) => {
    try {
      e.preventDefault();
      setLoading(true);
      const { password, email } = form;

      if (password.length <= 8) {
        toast.error('Password should be greater than 8 characters');
        setLoading(false);
        return;
      }
      if (email.length === 0) {
        toast.error('Please enter email');
        setLoading(false);
        return;
      }

      const { data } = await loginUserApi(form);
      if (data?.user?.email) {
        sessionStorage.setItem('email', data?.user?.email);
        toast.success('Login successful!');
        setTimeout(() => navigate('/dashboard'), 1000);
      }
    } catch (error) {
      if (error.message === 'Request failed with status code 401') {
        toast.error('Email or Password Wrong');
      } else {
        toast.error('An error occurred. Please try again.');
      }
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center p-4 min-h-screen bg-gradient-to-br via-white from-primary-50 to-accent-50">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center space-x-3">
            <img src="/favicon.png" alt="Research Sync" className="w-auto h-12" />
            <span className="text-2xl font-bold text-slate-900">Research Sync</span>
          </Link>
          <p className="mt-2 text-slate-600">Welcome back! Please login to your account.</p>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Log In</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={loginUser} className="space-y-4">
              {/* Email Input */}
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute top-3 left-3 w-4 h-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    placeholder="name@example.com"
                    onChange={handleInputs}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password">Password</Label>
                  <button type="button" className="text-sm text-primary hover:underline">
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute top-3 left-3 w-4 h-4 text-slate-400" />
                  <Input
                    id="password"
                    type="password"
                    name="password"
                    value={form.password}
                    placeholder="Enter your password"
                    onChange={handleInputs}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
                />
                <label htmlFor="remember" className="text-sm text-slate-600">
                  Remember me
                </label>
              </div>

              {/* Login Button */}
              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? 'Logging in...' : 'Log In'}
                {!loading && <ArrowRight className="ml-2 w-4 h-4" />}
              </Button>

              {/* Divider */}
              <div className="relative my-4">
                <div className="flex absolute inset-0 items-center">
                  <Separator />
                </div>
                <div className="flex relative justify-center text-xs uppercase">
                  <span className="px-2 bg-white text-slate-500">Or continue with</span>
                </div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-4">
                <Button type="button" variant="outline" disabled>
                  <img
                    src="https://www.google.com/favicon.ico"
                    alt="Google"
                    className="mr-2 w-4 h-4"
                  />
                  Google
                </Button>
                <Button type="button" variant="outline" disabled>
                  <img
                    src="https://www.facebook.com/favicon.ico"
                    alt="Facebook"
                    className="mr-2 w-4 h-4"
                  />
                  Facebook
                </Button>
              </div>
            </form>

            {/* Sign Up Link */}
            <div className="mt-6 text-sm text-center">
              <span className="text-slate-600">Don't have an account? </span>
              <Link to="/signup" className="font-medium text-primary hover:underline">
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="mt-4 text-center">
          <Link to="/" className="text-sm text-slate-600 hover:text-primary">
            ← Back to home
          </Link>
        </div>
      </div>

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}
