import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useEffect, useState } from "react";
import { FileText, CheckCircle2, Loader2 } from "lucide-react";
import SaveButton from "../layouts/SaveButton";

const Home = () => {
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [heroData, setHeroData] = useState({
    role: "",
    headingLine1: "",
    headingHighlight: "",
    headingLine2: "",
    description: "",
    github: "",
    linkedin: "",
    email: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ref = doc(db, "siteContent", "hero");
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setHeroData({
            role: snap.data().role || "",
            headingLine1: snap.data().headingLine1 || "",
            headingHighlight: snap.data().headingHighlight || "",
            headingLine2: snap.data().headingLine2 || "",
            description: snap.data().description || "",
            github: snap.data().github || "",
            linkedin: snap.data().linkedin || "",
            email: snap.data().email || "",
          });
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setHeroData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const saveData = async () => {
    try {
      setSaving(true);
      setSaveSuccess(false);

      await updateDoc(doc(db, "siteContent", "hero"), {
        ...heroData,
        updatedAt: serverTimestamp(),
      });

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error("Save failed", err);
      alert("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const heroFields = [
    {
      name: "role",
      label: "Role",
      type: "text",
      placeholder: "Enter your role...",
    },
    {
      name: "headingLine1",
      label: "Heading Line 1",
      type: "text",
      placeholder: "Enter first heading line...",
    },
    {
      name: "headingHighlight",
      label: "Heading Highlight",
      type: "text",
      placeholder: "Enter heading highlight...",
    },
    {
      name: "headingLine2",
      label: "Heading Line 2",
      type: "text",
      placeholder: "Enter second heading line...",
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      placeholder: "Enter hero description...",
    },
    {
      name: "github",
      label: "Github",
      type: "text",
      placeholder: "Enter Github URL...",
    },
    {
      name: "linkedin",
      label: "LinkedIn",
      type: "text",
      placeholder: "Enter LinkedIn URL...",
    },
    {
      name: "email",
      label: "Email",
      type: "text",
      placeholder: "Enter email...",
    },
  ];
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="bg-white h-screen overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-900 px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Hero Section</h1>
            <p className="text-blue-100 text-sm mt-1">
              Edit website's hero description
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 ">
        {saveSuccess && (
          <div className=" p-4 mb-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-800">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-medium">
              Your changes have been saved successfully!
            </span>
          </div>
        )}

        {heroFields.map((field) => (
          <div key={field.name} className="mb-4">
            <label className="block text-sm font-semibold text-slate-700 my-1">
              {field.label}
            </label>
            {field.type === "textarea" ? (
              <textarea
                name={field.name}
                value={heroData[field.name]}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-slate-700 placeholder-slate-400"
                placeholder={field.placeholder}
              />
            ) : (
              <input
                type={field.type}
                name={field.name}
                value={heroData[field.name]}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-slate-700 placeholder-slate-400"
                placeholder={field.placeholder}
              />
            )}
          </div>
        ))}

        <div className="flex items-center justify-end mt-6">
          <SaveButton
            saving={saving}
            saveSuccess={saveSuccess}
            onClick={saveData}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
