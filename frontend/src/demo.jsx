import { useState, useEffect } from "react"; // Import useEffect


import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getUsers, registerUser, deleteUser, updateUser } from "../api/users"; // Import updateUser



const UserModal = ({ isOpen, onClose, onUserAdded, initialData }) => { // Renamed and added initialData prop
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    bio: "",
    password: "password123", // Default password for new users
  });

  // Populate form data if in edit mode
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        email: initialData.email || "",
        role: initialData.role || "",
        bio: initialData.bio || "",
        password: initialData.password || "password123", // Keep existing password or default
      });
    } else {
      // Reset form for add mode
      setFormData({
        name: "",
        email: "",
        role: "",
        bio: "",
        password: "password123",
      });
    }
  }, [isOpen, initialData]); // Listen to isOpen and initialData changes

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userData = {
        name: formData.name,
        email: formData.email,
        role: formData.role,
        bio: formData.bio,
        password: formData.password,
        profile_image_url: initialData?.profile_image_url || "", // Keep existing or default
      };

      if (initialData) {
        // Edit mode
        await updateUser(initialData.id, userData);
        alert("User updated successfully!");
      } else {
        // Add mode
        await registerUser(userData);
        alert("User added successfully!");
      }
      onUserAdded(); // Notify parent to refresh user list
      onClose(); // Close modal
    } catch (error) {
      console.error("Error saving user:", error);
      alert("Failed to save user.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="p-5 fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{initialData ? "Edit User" : "Add New User"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            {" "}
            {/* Add onSubmit */}
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="role">Role</Label>
                <Input
                  id="role" 
                  placeholder="Developer"
                  value={formData.role}
                  onChange={handleChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="bio">Bio</Label>
                <Input
                  id="bio"
                  placeholder="User"
                  value={formData.bio}
                  onChange={handleChange}
                />
              </div>
              {/* Password field only for Add mode */}
              {!initialData && (
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="password123"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>
              )}
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={onClose} type="button">
                  Cancel
                </Button>{" "}
                {/* type="button" to prevent form submission */}
                <Button type="submit">{initialData ? "Save Changes" : "Add User"}</Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

const AllUsersPage = () => {
  const [users, setUsers] = useState([]); // Initialize as empty array
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null); // New state for editing user

  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
      alert("Failed to fetch users.");
    }
  };

  useEffect(() => {
    fetchUsers(); // Fetch users on component mount
  }, []); // Empty dependency array means it runs once on mount

  const handleUserAdded = () => {
    fetchUsers(); // Re-fetch users after a new user is added or updated
  };

  const handleDelete = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(userId);
        alert("User deleted successfully!");
        fetchUsers(); // Re-fetch users after deletion
      } catch (error) {
        console.error("Error deleting user:", error);
        alert("Failed to delete user.");
      }
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingUser(null); // Clear editing user when modal closes
    setIsModalOpen(false);
  };

const AddUserModal = ({ isOpen, onClose, onUserAdded }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    bio: "",
    password: "password123", // Default password for new users
  });
console.log(formData);

  // Add useEffect to reset form on close
  useEffect(() => {
    if (!isOpen) {
      setFormData({
        name: "",
        email: "",
        role: "",
        bio: "",
        password: "password123",
      });
    }
  }, [isOpen]);

  const handleChange = (e) => {
  
    const { id, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newUser = {
        name: formData.name,
        email: formData.email,
        role: formData.role,
        bio: formData.bio,
      };

      
      await registerUser(newUser); // Use registerUser from API
      alert("User added successfully!");
      onUserAdded(); // Notify parent to refresh user list
      onClose(); // Close modal
    } catch (error) {
      console.error("Error adding user:", error);
      alert("Failed to add user.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="p-5 fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Add New User</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            {" "}
            {/* Add onSubmit */}
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="role">Role</Label>
                <Input
                  id="role"
                  placeholder="User"
                  value={formData.role}
                  onChange={handleChange}
     
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="bio">Bio</Label>
                <Input
                  id="bio"
                  placeholder="Developer"
                  value={formData.bio}
                  onChange={handleChange}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={onClose} type="button">
                  Cancel
                </Button>{" "}
                {/* type="button" to prevent form submission */}
                <Button type="submit">Add User</Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};


}


export default AllUsersPage;
