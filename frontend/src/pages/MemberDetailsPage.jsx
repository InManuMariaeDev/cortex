import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EditMemberDetailsModal from "@/components/EditMemberDetailsModal";
import { Edit, Camera, FileText, Loader2 } from "lucide-react";

const MemberDetailsPage = () => {
  const { memberId } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const imageInputRef = useRef(null);
  const resumeInputRef = useRef(null);

  const fetchMember = async () => {
    try {
      const docRef = doc(db, "members", memberId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const memberData = { id: docSnap.id, ...docSnap.data() };
        setMember(memberData);
      } else {
        setError("No such member found!");
      }
    } catch (err) {
      console.error("Error fetching member:", err);
      setError("Failed to fetch member details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (memberId) {
      fetchMember();
    }
  }, [memberId]);

  const handleImageUpload = async () => {
    if (!imageFile) return;
    setUploadingImage(true);
    try {
      const imageRef = ref(storage, `member_images/${memberId}/${imageFile.name}`);
      await uploadBytes(imageRef, imageFile);
      const imageUrl = await getDownloadURL(imageRef);
      await updateDoc(doc(db, "members", memberId), { imageUrl });
      setMember((prev) => ({ ...prev, imageUrl }));
      alert("Image uploaded successfully!");
      setImageFile(null); // Clear selected file
    } catch (err) {
      console.error("Error uploading image:", err);
      alert("Failed to upload image.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleResumeUpload = async () => {
    if (!resumeFile) return;
    setUploadingResume(true);
    try {
      const resumeRef = ref(storage, `member_resumes/${memberId}/${resumeFile.name}`);
      await uploadBytes(resumeRef, resumeFile);
      const resumeUrl = await getDownloadURL(resumeRef);
      await updateDoc(doc(db, "members", memberId), { resumeUrl });
      setMember((prev) => ({ ...prev, resumeUrl }));
      alert("Resume uploaded successfully!");
      setResumeFile(null); // Clear selected file
    } catch (err) {
      console.error("Error uploading resume:", err);
      alert("Failed to upload resume.");
    } finally {
      setUploadingResume(false);
    }
  };

  if (loading) {
    return <div className="p-6">Loading member details...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500">Error: {error}</div>;
  }

  if (!member) {
    return <div className="p-6">Member not found.</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Member Details</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Basic Info and Editable Details */}
        <Card className="p-6 text-center relative">
          <div className="flex flex-col items-center mb-6">
            <div className="relative w-40 h-40 mb-4">
              {member.imageUrl && member.imageUrl !== "" ? (
                <img src={member.imageUrl} alt="Profile" className="w-full h-full object-cover rounded-full border-2 border-gray-300" />
              ) : (
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYI05R8njC7PiGxxK_l04fxSBAVOV68Op0S-HaNH48kFJ480Y-V7ouPY7jC6RINKdxVNE&usqp=CAU" alt="Default Profile" className="w-full h-full object-cover rounded-full border-2 border-gray-300" />
              )}
              <input
                id="imageUpload"
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setImageFile(file);
                    // Automatically trigger upload after file selection
                    setUploadingImage(true);
                    try {
                      const imageRef = ref(storage, `member_images/${memberId}/${file.name}`);
                      await uploadBytes(imageRef, file);
                      const imageUrl = await getDownloadURL(imageRef);
                      await updateDoc(doc(db, "members", memberId), { imageUrl });
                      setMember((prev) => ({ ...prev, imageUrl }));
                      alert("Image uploaded successfully!");
                      setImageFile(null); // Clear selected file
                    } catch (err) {
                      console.error("Error uploading image:", err);
                      alert("Failed to upload image.");
                    } finally {
                      setUploadingImage(false);
                    }
                  }
                }}
                className="hidden"
                ref={imageInputRef}
              />
              <Button
                onClick={() => imageInputRef.current.click()}
                className="absolute bottom-0 right-0 rounded-full p-2 bg-blue-500 text-white hover:bg-blue-600"
                variant="ghost"
                size="icon"
                disabled={uploadingImage}
              >
                {uploadingImage ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
              </Button>
            </div>
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="text-gray-600">{member.role}</p>
          </div>

          <div className="space-y-2 text-left">
            <p><strong>Email:</strong> {member.email}</p>
            <p><strong>Mobile:</strong> {member.mobile}</p>
            {member.address ? (
              <p><strong>Address:</strong> {member.address}</p>
            ) : (
              <p className="text-gray-500">No address provided. <span className="text-blue-500 cursor-pointer" onClick={() => setIsEditModalOpen(true)}>Add Address</span></p>
            )}
          </div>
          <Button
            onClick={() => setIsEditModalOpen(true)}
            className="absolute bottom-4 right-4 p-0"
            variant="ghost"
            size="icon"
          >
            <Edit className="w-5 h-5 text-blue-500" />
          </Button>
        </Card>

        {/* Right Column: Documents */}
        <Card className="p-6">
          <CardTitle className="mb-4">Documents</CardTitle>
          <div className="space-y-6">
            <div className="border-b pb-4 flex flex-col items-center">
              <Label htmlFor="resumeUpload" className="text-lg font-medium mb-2">Resume (PDF)</Label>
              {member.resumeUrl ? (
                <a href={member.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline mt-2">View Resume</a>
              ) : (
                <p className="text-gray-500 mt-2">No resume uploaded.</p>
              )}
              <input
                id="resumeUpload"
                type="file"
                accept=".pdf"
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setResumeFile(file);
                    // Automatically trigger upload after file selection
                    setUploadingResume(true);
                    console.log(file)
                    try {
                      const resumeRef = ref(storage, `member_resumes/${memberId}/${file.name}`);
                      console.log(resumeRef);
                      
                      await uploadBytes(resumeRef, file);
                      const resumeUrl = await getDownloadURL(resumeRef);
                      await updateDoc(doc(db, "members", memberId), { resumeUrl });
                      setMember((prev) => ({ ...prev, resumeUrl }));
                      alert("Resume uploaded successfully!");
                      setResumeFile(null); // Clear selected file
                    } catch (err) {
                      console.error("Error uploading resume:", err);
                      alert("Failed to upload resume.");
                    } finally {
                      setUploadingResume(false);
                    }
                  }
                }}
                className="hidden"
                ref={resumeInputRef}
              />
              <Button onClick={() => resumeInputRef.current.click()} className="mt-3 w-full" variant="outline">
                {uploadingResume ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="w-5 h-5 mr-2" />} {resumeFile ? resumeFile.name : "Select Resume"}
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <EditMemberDetailsModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        initialData={member}
        onDetailsUpdated={fetchMember}
      />
    </div>
  );
};

export default MemberDetailsPage;
