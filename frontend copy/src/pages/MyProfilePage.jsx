import { useState, useEffect, useContext } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { updateUser as apiUpdateUser, uploadProfileImage } from '../api/users';
import { UserContext } from '../context/UserContext';

const MyProfilePage = () => {
  const { user, updateUser } = useContext(UserContext);

  const [profileFormData, setProfileFormData] = useState({
    name: '',
    email: '',
    bio: '',
    role: '',
    profile_image_url: '',
  });

  const [passwordFormData, setPasswordFormData] = useState({
    newPassword: '',
    confirmNewPassword: '',
  });

  useEffect(() => {
    if (user) {
      setProfileFormData({
        name: user.name || '',
        email: user.email || '',
        bio: user.bio || '',
        role: user.role || '',
        profile_image_url: user.profile_image_url || 'https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_incoming&w=740&q=80',
      });
    }
  }, [user]);

  const handleProfileChange = (e) => {
    const { id, value } = e.target;
    setProfileFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handlePasswordChange = (e) => {
    const { id, value } = e.target;
    setPasswordFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    const userUpdatePayload = {
      ...user,
      name: profileFormData.name,
      email: profileFormData.email,
      bio: profileFormData.bio,
    };

    try {
      const response = await apiUpdateUser(user.id, userUpdatePayload);
      if (response.status === 200) {
        alert('Profile details updated successfully!');
        updateUser(response.data); // Update context
      } else {
        alert('Failed to update profile details.');
      }
    } catch (error) {
      console.error('Error updating profile details:', error);
      alert('An error occurred while updating profile details.');
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    if (passwordFormData.newPassword !== passwordFormData.confirmNewPassword) {
      alert('New passwords do not match!');
      return;
    }

    const passwordUpdatePayload = {
      ...user,
      password: passwordFormData.newPassword,
    };

    try {
      const response = await apiUpdateUser(user.id, passwordUpdatePayload);
      if (response.status === 200) {
        alert('Password updated successfully!');
        updateUser(response.data); // Update context
        setPasswordFormData({ newPassword: '', confirmNewPassword: '' });
      } else {
        alert('Failed to update password.');
      }
    } catch (error) {
      console.error('Error updating password:', error);
      alert('An error occurred while updating password.');
    }
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file || !user) return;

    try {
      const uploadResponse = await uploadProfileImage(file);
      const newImageUrl = uploadResponse.data.url;

      const photoUpdatePayload = {
        ...user,
        profile_image_url: newImageUrl,
      };

      const updateUserResponse = await apiUpdateUser(user.id, photoUpdatePayload);

      if (updateUserResponse.status === 200) {
        alert('Profile picture updated successfully!');
        updateUser(updateUserResponse.data); // Update context
      } else {
        alert('Failed to update profile picture.');
      }
    } catch (error) {
      console.error('Error updating profile picture:', error);
      alert('An error occurred while updating the profile picture.');
    }
  };

  if (!user) {
    return <div>Loading...</div>; // Or a loading spinner
  }

  return (
    <div className="sm:p-6 space-y-6">
      <h2 className="text-3xl font-bold">My Profile</h2>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Profile Picture</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              <img
                src={profileFormData.profile_image_url}
                alt={profileFormData.name}
                className="w-32 h-32 rounded-full object-cover"
              />
              <input
                type="file"
                id="profile-photo-upload"
                className="hidden"
                accept="image/*"
                onChange={handlePhotoChange}
              />
              <Label htmlFor="profile-photo-upload">
                <Button asChild>
                  <span>Change Photo</span>
                </Button>
              </Label>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Details</CardTitle>
              <CardDescription>Update your personal information.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" value={profileFormData.name} onChange={handleProfileChange} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={profileFormData.email} onChange={handleProfileChange} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Input id="bio" value={profileFormData.bio} onChange={handleProfileChange} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" value={profileFormData.role} disabled />
                </div>
                <div className="flex justify-end">
                  <Button type="submit">Save Changes</Button>
                </div>
              </form>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>Update your password.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" value={passwordFormData.newPassword} onChange={handlePasswordChange} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
                  <Input id="confirmNewPassword" type="password" value={passwordFormData.confirmNewPassword} onChange={handlePasswordChange} />
                </div>
                <div className="flex justify-end">
                  <Button type="submit">Change Password</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MyProfilePage;
