import React, { useState, useEffect } from 'react';
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const EditMemberDetailsModal = ({ isOpen, onClose, initialData, onDetailsUpdated }) => {
  const [formData, setFormData] = useState({
    email: "",
    mobile: "",
    address: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        email: initialData.email || "",
        mobile: initialData.mobile || "",
        address: initialData.address || "",
        role:initialData.role || ""
      });
    } else {
      setFormData({ email: "", mobile: "", address: "",role:"" });
    }
  }, [isOpen, initialData]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!initialData || !initialData.id) {
      alert("Member ID is missing for update.");
      return;
    }

    try {
      const memberRef = doc(db, "members", initialData.id);
      await updateDoc(memberRef, {
        email: formData.email,
        mobile: formData.mobile,
        address: formData.address,
        role:formData.role
      });
      alert("Member details updated successfully!");
      onDetailsUpdated();
      onClose();
    } catch (error) {
      console.error("Error updating member details:", error);
      alert("Failed to update member details.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="p-5 fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Edit Member Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input id="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleChange} />
              </div>
                  <div className="grid gap-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" placeholder="Role" value={formData.role} onChange={handleChange} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="address">Address</Label>
                <textarea
                  id="address"
                  placeholder="Enter full address"
                  value={formData.address}
                  onChange={handleChange}
                  className="flex h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={onClose} type="button">Cancel</Button>
                <Button type="submit">Save Changes</Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default EditMemberDetailsModal;
