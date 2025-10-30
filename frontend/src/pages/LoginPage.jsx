import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { auth } from '../firebase'; // Import auth from your firebase config
import { signInWithEmailAndPassword } from "firebase/auth"; // Import the sign-in function

export function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      setLoading(false);
      setSuccessMessage('Login Successful! Redirecting to dashboard...');
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);

    } catch (error) {
      setLoading(false);
      console.error('Error during login:', error.code);
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        setError('Invalid email or password. Please try again.');
      } else {
        setError('An error occurred during login.');
      }
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0')",
      }}
    >
      <div className="w-full max-w-md lg:max-w-4xl mx-auto lg:grid grid-cols-2 lg:gap-20 0">
        <div className="flex flex-col justify-center text-black mb-5">
          <h2 className="text-[2em] font-bold">Welcome Back!</h2>
          <p className="mt-4 text-[1em]">
            Enter your personal details and start your journey with us.
          </p>
        </div>
        <Card className="w-full bg-black/60 backdrop-blur-lg border border-white/20 shadow-lg text-white">
          <CardHeader>
            <CardTitle className="text-[2rem]">Login </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2 ">
                  <Label htmlFor="email" className="text-[1.25rem]">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    className="placeholder:text-[1.25rem] bg-transparent border-white/20 placeholder:text-gray-300"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password" className="text-[1.25rem]">
                      Password
                    </Label>
                    <a
                      href="#"
                      className="text-[0.75rem] ml-auto inline-block text-sm underline-offset-4 hover:underline text-yellow-500"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    required
                    className="bg-transparent border-white/20"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>
                {error && <p className="text-red-400 text-center font-semibold pt-4">{error}</p>}
                {successMessage && <p className="text-green-400 text-center font-semibold pt-4">{successMessage}</p>}
              </div>
              <CardFooter className="flex-col gap-2 mt-5">
                <Button
                  type="submit"
                  disabled={loading}
                  className="text-[1.25rem] w-full bg-white/20 hover:bg-white/30"
                >
                  {loading ? 'Logging in...' : 'Login'}
                </Button>
                <Button type="button"
                // onClick={handleGoogleLogin}
                  variant="outline"
                  className="text-[1.25rem] w-full border-white/20 text-gray-900 hover:bg-white/10 hover:text-black"
                >
                  Login with Google
                </Button>
              </CardFooter>
            </form>
          </CardContent>
          <div className="text-center text-green-400">
            <p>
              Not registered yet?
              <Link to="/register" className="ms-3 text-blue-400 text-[1rem]">Sign Up</Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default LoginPage;