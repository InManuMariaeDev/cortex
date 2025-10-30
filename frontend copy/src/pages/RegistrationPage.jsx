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
import { registerUser } from '../api/users';

export function RegistrationPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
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

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const newUser = {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      password: formData.password, // In a real app, you should hash the password
      role: formData.email === 'admincoretx@gmail.com' ? 'Admin' : 'User',
      bio: '', // Default empty bio
      profile_image_url: '', // Default avatar
    };

    try {
      await registerUser(newUser);
      alert('Registration successful!');
      navigate('/login');
      console.log(formData);
      
    } catch (error) {
      console.error('Error during registration:', error);
      alert('An error occurred during registration.');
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
      <div className="w-full  max-w-md lg:max-w-5xl mx-auto lg:grid grid-cols-2 lg:gap-20 0">
        <div className="flex flex-col justify-center text-black mb-5">
          <h2 className="text-[2em] font-bold">Create Your Account!</h2>
          <p className="mt-4 text-[1em]">
            {" "}
            Enter your personal details and start your journey with us.
          </p>
        </div>
        <Card className="w-full bg-black/60 backdrop-blur-lg border border-white/20 shadow-lg text-white">
          <CardHeader>
            <CardTitle className="text-[2rem]">Sign Up</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-6">
                <div className="sm:grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="firstName" className="text-[1.25rem]">
                      {" "}
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      placeholder="First Name"
                      required
                      className="placeholder:text-[1rem] bg-transparent border-white/20 placeholder:text-gray-400"
                      value={formData.firstName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="lastName" className="text-[1.25rem]">
                      {" "}
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      placeholder="Last Name"
                      // required
                      className="placeholder:text-[1rem] bg-transparent border-white/20 placeholder:text-gray-400"
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email" className="text-[1.25rem]">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                        autoComplete="off"
                    placeholder="Email"
                    required
                    className="
placeholder:text-[1rem] placeholder:text-gray-400 bg-transparent border-white/20 "
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password" className="text-[1.25rem] ">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    placeholder="Password"
                    className="bg-transparent border-white/20 
placeholder:text-[1rem] placeholder:text-gray-400"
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
                    placeholder="Confirm Password"
                    className="bg-transparent border-white/20 
placeholder:text-[1rem] placeholder:text-gray-400"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <CardFooter className="flex-col gap-2 mt-6">
                <Button
                  type="submit"
                  className="text-[1.25rem] w-full bg-white/20 hover:bg-white/30"
                >
                  Sign Up
                </Button>
                <Button
                  variant="outline"
                  className="text-[1.25rem] w-full border-white/20 text-gray-900 hover:bg-white/10 hover:text-black"
                >
                  Sign Up with Google
                </Button>
              </CardFooter>
            </form>
          </CardContent>
          <div className="text-center">
            <p>Alraedy a user?  <Link to="/login" className="ms-3 text-blue-400 text-[1rem]">
                  Login
      
              </Link></p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default RegistrationPage;
