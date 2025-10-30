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
import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, updateProfile } from "firebase/auth";
import { doc, setDoc,getDoc } from "firebase/firestore";

export function RegistrationPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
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

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      setLoading(false);
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: `${formData.firstName} ${formData.lastName}`,
      });

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,

        email: formData.email,
        name: `${formData.firstName} ${formData.lastName}`,
        role: formData.email === 'admincoretx@gmail.com' ? 'Admin' : 'User',
        bio: '',
        profile_image_url: '',
        createdAt: new Date(),
      });

      setLoading(false);
      setSuccessMessage('Registration Successful! Redirecting to dashboard...');
      
      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (error) {
      setLoading(false);
      console.error('Error during registration:', error.code);
      if (error.code === 'auth/email-already-in-use') {
        setError('Email already in use. Please try logging in or use a different email.');
      } else {
        setError('An error occurred during registration.');
      }
    }
  };

  const handleGoogleSignUp = async () => {
    setError('');
    setSuccessMessage('');
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
const userDocRef = doc(db, "users", user.uid); 
const docSnap = await getDoc(userDocRef); 
 if (!docSnap.exists()) {                                                                      
                                                                                              
       await setDoc(userDocRef, {                                                                  
        uid: user.uid,                                                                            
  
          email: user.email,
          name: user.displayName,
          profile_image_url: user.photoURL,
          role: "", // Default role
          bio: "",
          createdAt: new Date(),
        });
      }

      setLoading(false);
      setSuccessMessage('Google Sign-Up Successful! Redirecting to dashboard...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      setLoading(false);
      console.error('Error during Google Sign-Up:', error.code, error.message);
      setError('Failed to sign up with Google. Please try again.');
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
          <h2 className="text-[2em] font-bold">Join Us!</h2>
          <p className="mt-4 text-[1em]">
            Create your account to unlock all features.
          </p>
        </div>
        <Card className="w-full bg-black/60 backdrop-blur-lg border border-white/20 shadow-lg text-white">
          <CardHeader>
            <CardTitle className="text-[2rem]">Register</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="firstName" className="text-[1.25rem]">
                    First Name
                  </Label>
                  <Input
                    id="firstName"
                    type="text"
                    placeholder="First Name"
                    required
                    className="placeholder:text-[1.25rem] bg-transparent border-white/20 placeholder:text-gray-300"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lastName" className="text-[1.25rem]">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    type="text"
                    placeholder="Last Name"
                    required
                    className="placeholder:text-[1.25rem] bg-transparent border-white/20 placeholder:text-gray-300"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email" className="text-[1.25rem]">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Email ID"
                    required
                    className="placeholder:text-[1.25rem] bg-transparent border-white/20 placeholder:text-gray-300"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password" className="text-[1.25rem]">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    className="bg-transparent border-white/20"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="confirmPassword" className="text-[1.25rem]">
                    Confirm Password
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    required
                    className="bg-transparent border-white/20"
                    value={formData.confirmPassword}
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
                  {loading ? 'Registering...' : 'Register'}
                </Button>
                <Button
                  type="button"
                  onClick={handleGoogleSignUp}
                  variant="outline"
                  className="text-[1.25rem] w-full border-white/20 text-gray-900 hover:bg-white/10 hover:text-black"
                >
                  Sign up with Google
                </Button>
              </CardFooter>
            </form>
          </CardContent>
          <div className="text-center text-green-400">
            <p>
              Already have an account?
              <Link to="/login" className="ms-3 text-blue-400 text-[1rem]">Login</Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default RegistrationPage;
