import { useState, useEffect, useContext } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "../firebase"; // Import firestore instance
import { collection, addDoc, onSnapshot, query, where, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { UserContext } from "../context/UserContext"; // Import user context
import { useNavigate } from 'react-router-dom';

const MemberModal = ({ isOpen, onClose, onMemberAdded, user }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    role: "",
    address:""
  });

  useEffect(() => {
  
      setFormData({ name: "", email: "", mobile: "", role: "", address:"" });
    
  }, [isOpen]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please fill out at least name and email.");
      return;
    }

    try {

        // Add mode
        console.log("User object in MemberModal handleSubmit:", user);
        console.log("User UID in MemberModal handleSubmit:", user?.uid);
        await addDoc(collection(db, "members"), {
          ...formData,
          createdBy: user.uid, // Link the member to the logged-in user
        });
        alert("Member added successfully!");
      
      onMemberAdded();
      onClose();
    } catch (error) {
      console.error("Error saving member:", error);
      alert("Failed to save member.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="p-5 fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Add New Member</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Email ID" value={formData.email} onChange={handleChange} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input id="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleChange} />
                
              </div>
              <div className="grid gap-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" placeholder="Role" value={formData.role} onChange={handleChange} />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={onClose} type="button">Cancel</Button>
                <Button type="submit">Add Member</Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

const AllMembersPage = () => {
  const [members, setMembers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user } = useContext(UserContext); // Get the logged-in user
  const navigate = useNavigate(); // Initialize useNavigate

  // Real-time listener for members
  useEffect(() => {
    if (!user) return; // Don't fetch if no user is logged in

    const membersCollection = collection(db, "members");
    const q = query(membersCollection, where("createdBy", "==", user.uid));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const membersData = [];
      querySnapshot.forEach((doc) => {
        membersData.push({ id: doc.id, ...doc.data() });
      });
      setMembers(membersData);
    });

    return () => unsubscribe(); // Cleanup listener on unmount
  }, [user]);

  const handleDelete = async (memberId) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      try {
        await deleteDoc(doc(db, "members", memberId));
        alert("Member deleted successfully!");
      } catch (error) {
        console.error("Error deleting member:", error);
        alert("Failed to delete member.");
      }
    }
  };

  // const handleEdit = (member) => {
  //   setEditingMember(member);
  //   setIsModalOpen(true);
  // };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold">All Members</h2>
        <Button onClick={() => { setIsModalOpen(true); }}>
          <Plus className="w-5 h-5 mr-2" />
          Add Member
        </Button>
      </div>
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Sl. No</th>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Mobile</th>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Role</th>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-right text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {members.map((member,index) => (
              <tr key={member.id} className="cursor-pointer hover:bg-gray-50" onClick={() => navigate(`/dashboard/members/${member.id}`)}>
                <td className="px-6 py-4 whitespace-nowrap">{index+1}</td>

                <td className="px-6 py-4 whitespace-nowrap">{member.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{member.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">{member.mobile}</td>
                <td className="px-6 py-4 whitespace-nowrap">{member.role}</td>
                <td className="px-6 py-4 text-right whitespace-nowrap">
                  <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); handleDelete(member.id); }}>
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <MemberModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onMemberAdded={() => {}} // No longer needed as onSnapshot handles updates
        user={user} // Pass the current user to the modal
      />
    </div>
  );
};

export default AllMembersPage;