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
import { uploadProfileImage } from '../api/users';
import { doc, updateDoc } from "firebase/firestore";
import { updatePassword, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { db, auth } from '../firebase';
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
      console.log(user,"user");
      
      setProfileFormData({
        // name: user.name || '',
            name: user.displayName || '',
        email: user.email || '',
        bio: user.bio || '',
        role: user.role || '',
        profile_image_url:user.profile_image_url?user.profile_image_url: user.photoURL?user.photoURL: 'https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_incoming&w=740&q=80',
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

    const userDocRef = doc(db, "users", user.uid);

    try {
      await updateDoc(userDocRef, {
        bio: profileFormData.bio,
        role:profileFormData.role
      });
      alert('Profile details updated successfully!');
      // Optionally, update context if you want the change to be reflected immediately without a reload
      updateUser({ ...user, bio: profileFormData.bio });
    } catch (error) {
      console.error('Error updating profile details:', error);
      alert('An error occurred while updating profile details.');
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    if (!passwordFormData.oldPassword) {
      alert('Please enter your old password.');
      return;
    }

    if (!passwordFormData.newPassword) {
      alert('New password cannot be empty.');
      return;
    }

    if (passwordFormData.newPassword !== passwordFormData.confirmNewPassword) {
      alert('New passwords do not match!');
      return;
    }
    
    if (passwordFormData.oldPassword === passwordFormData.newPassword) {
      alert('New password cannot be the same as the old password.');
      return;
    }

    try {
      // Step 1: Re-authenticate the user with their old password to verify it.
      const credential = EmailAuthProvider.credential(user.email, passwordFormData.oldPassword);
      await reauthenticateWithCredential(auth.currentUser, credential);

      // Step 2: If re-authentication is successful, then update to the new password.
      await updatePassword(auth.currentUser, passwordFormData.newPassword);

      alert('Password updated successfully!');
      setPasswordFormData({ oldPassword: '', newPassword: '', confirmNewPassword: '' });

    } catch (error) {
      console.error("Failed to change password:", error);
      // The most common error here will be `auth/wrong-password` from the re-authentication step.
      alert("Failed to change password. Please double-check that your OLD password is correct.");
    }
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file || !user) return;

    try {
      // Note: uploadProfileImage is still calling your separate backend.
      // This part of the logic is unchanged.
      const uploadResponse = await uploadProfileImage(file);
      const newImageUrl = uploadResponse.data.url;

      const userDocRef = doc(db, "users", user.uid);
      await updateDoc(userDocRef, {
        profile_image_url: newImageUrl,
      });
      updateUser({ ...user, profile_image_url: newImageUrl }); // Update context
      alert('Profile picture updated successfully!');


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
                  <Input id="name" value={profileFormData.name} onChange={handleProfileChange} disabled />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={profileFormData.email} onChange={handleProfileChange} disabled />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Input id="bio" value={profileFormData.bio} onChange={handleProfileChange} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" value={profileFormData.role} />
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
                  <Label htmlFor="oldPassword">Old Password</Label>
                  <Input id="oldPassword" type="password" value={passwordFormData.oldPassword} onChange={handlePasswordChange} />
                </div>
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
