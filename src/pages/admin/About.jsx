import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useEffect, useState } from "react";
import { FileText, CheckCircle2 } from "lucide-react";

import SaveButton from "../layouts/SaveButton";

const About = () => {
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [aboutData, setAboutData] = useState({
    header: { title: "", subtitle: "", highlight: "", description: "" },
    education: { title: "", subtitle: "", items: [] },
    workExperience: { title: "", subtitle: "", items: [] },
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ref = doc(db, "siteContent", "about");
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setAboutData({
            header: {
              title: snap.data().header?.title || "",
              subtitle: snap.data().header?.subtitle || "",
              highlight: snap.data().header?.highlight || "",
              description: snap.data().header?.description || "",
            },
            education: {
              title: snap.data().education?.title || "",
              subtitle: snap.data().education?.subtitle || "",
              items: snap.data().education?.items || [],
            },
            workExperience: {
              title: snap.data().workExperience?.title || "",
              subtitle: snap.data().workExperience?.subtitle || "",
              items: snap.data().workExperience?.items || [],
            },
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
    setAboutData((prev) => ({
      ...prev,
      header: { ...prev.header, [name]: value },
    }));
  };

  const saveData = async () => {
    try {
      setSaving(true);
      setSaveSuccess(false);

      await updateDoc(doc(db, "siteContent", "about"), {
        ...aboutData,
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
  const handleHeaderChange = (e) => {
    const { name, value } = e.target;
    setAboutData((prev) => ({
      ...prev,
      header: { ...prev.header, [name]: value },
    }));
  };
  const handleEducationChange = (index, field, value) => {
    const newItems = [...aboutData.education.items];
    newItems[index][field] = value;
    setAboutData((prev) => ({
      ...prev,
      education: { ...prev.education, items: newItems },
    }));
  };

  const addEducationItem = () => {
    setAboutData((prev) => ({
      ...prev,
      education: {
        ...prev.education,
        items: [
          ...prev.education.items,
          { degree: "", description: "", institution: "", period: "" },
        ],
      },
    }));
  };
  const handleWorkChange = (index, field, value) => {
    const newItems = [...aboutData.workExperience.items];
    newItems[index][field] = value;
    setAboutData((prev) => ({
      ...prev,
      workExperience: { ...prev.workExperience, items: newItems },
    }));
  };

  const addWorkItem = () => {
    setAboutData((prev) => ({
      ...prev,
      workExperience: {
        ...prev.workExperience,
        items: [
          ...prev.workExperience.items,
          {
            role: "",
            company: "",
            description: "",
            period: "",
            achievements: [],
          },
        ],
      },
    }));
  };

  const removeWorkItem = (index) => {
    const newItems = [...aboutData.workExperience.items];
    newItems.splice(index, 1);
    setAboutData((prev) => ({
      ...prev,
      workExperience: { ...prev.workExperience, items: newItems },
    }));
  };

  const removeEducationItem = (index) => {
    const newItems = [...aboutData.education.items];
    newItems.splice(index, 1);
    setAboutData((prev) => ({
      ...prev,
      education: { ...prev.education, items: newItems },
    }));
  };

  const aboutFields = [
    { name: "subtitle", label: "Subtitle" },
    { name: "title", label: "Title" },
    { name: "highlight", label: "Highlight" },
    { name: "description", label: "Description" },
  ];

  const educationMetaFields = [
    { name: "title", label: "Title" },
    { name: "subtitle", label: "Subtitle" },
  ];

  const educationFields = [
    { name: "institution", label: "Institution", type: "text" },
    { name: "degree", label: "Degree", type: "text" },
    { name: "period", label: "Period", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
  ];

  const workExperiencemetaFields = [
    { name: "title", label: "Title" },
    { name: "subtitle", label: "Subtitle" },
  ];

  const workExperienceFields = [
    { name: "achievements", label: "Achievements", type: "textarea" },
    { name: "company", label: "Company", type: "text" },
    { name: "role", label: "Role", type: "text" },
    { name: "period", label: "Period", type: "text" },
  ];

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

        <div>
          <h2 className="text-xl font-semibold mb-3">Header</h2>
          {aboutFields.map((field) => (
            <div key={field.name} className="mb-3">
              <label className="block text-sm font-medium text-gray-700">
                {field.label}
              </label>
              {field.name === "description" ? (
                <textarea
                  name={field.name}
                  value={aboutData.header[field.name]}
                  onChange={handleHeaderChange}
                  placeholder={field.placeholder}
                  className="w-full px-3 py-2 border rounded"
                />
              ) : (
                <input
                  type="text"
                  name={field.name}
                  value={aboutData.header[field.name]}
                  onChange={handleHeaderChange}
                  placeholder={field.placeholder}
                  className="w-full px-3 py-2 border rounded"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mb-6 flex flex-col justify-between">
          <h2 className="text-xl font-semibold mb-3">Education</h2>

          <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {educationMetaFields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                </label>
                <input
                  type="text"
                  value={aboutData.education[field.name]}
                  onChange={(e) =>
                    setAboutData((prev) => ({
                      ...prev,
                      education: {
                        ...prev.education,
                        [field.name]: e.target.value,
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border rounded"
                  placeholder={field.label}
                />
              </div>
            ))}
          </div>

          {aboutData.education.items.map((item, idx) => (
            <div
              key={idx}
              className="mb-4 p-4 border rounded-lg flex flex-col justify-between"
            >
              {educationFields.map((field) => (
                <div key={field.name} className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {field.label}
                  </label>

                  {field.type === "textarea" ? (
                    <textarea
                      value={item[field.name]}
                      onChange={(e) =>
                        handleEducationChange(idx, field.name, e.target.value)
                      }
                      className="w-full px-3 py-2 border rounded"
                      placeholder={field.label}
                    />
                  ) : (
                    <input
                      type={field.type}
                      value={item[field.name]}
                      onChange={(e) =>
                        handleEducationChange(idx, field.name, e.target.value)
                      }
                      className="w-full px-3 py-2 border rounded"
                      placeholder={field.label}
                    />
                  )}
                </div>
              ))}

              {/* Remove button bottom-right */}
              <div className="flex justify-end mt-2">
                <button
                  onClick={() => removeEducationItem(idx)}
                  className="px-4 py-2 bg-red-600 text-white rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="flex justify-end">
            <button
              onClick={addEducationItem}
              className="px-4 py-2 bg-blue-600 text-white rounded "
            >
              + Add Education
            </button>
          </div>
        </div>

        <div className="mb-6 flex flex-col justify-between">
          <h2 className="text-xl font-semibold mb-3">Work Experience</h2>

          <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {workExperiencemetaFields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                </label>
                <input
                  type="text"
                  value={aboutData.workExperience[field.name]}
                  onChange={(e) =>
                    setAboutData((prev) => ({
                      ...prev,
                      workExperience: {
                        ...prev.workExperience,
                        [field.name]: e.target.value,
                      },
                    }))
                  }
                  className="w-full px-3 py-2 border rounded"
                  placeholder={field.label}
                />
              </div>
            ))}
          </div>

          {aboutData.education.items.map((item, idx) => (
            <div
              key={idx}
              className="mb-4 p-4 border rounded-lg flex flex-col justify-between"
            >
              {educationFields.map((field) => (
                <div key={field.name} className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {field.label}
                  </label>

                  {field.type === "textarea" ? (
                    <textarea
                      value={item[field.name]}
                      onChange={(e) =>
                        handleWorkChange(idx, field.name, e.target.value)
                      }
                      className="w-full px-3 py-2 border rounded"
                      placeholder={field.label}
                    />
                  ) : (
                    <input
                      type={field.type}
                      value={item[field.name]}
                      onChange={(e) =>
                        handleWorkChange(idx, field.name, e.target.value)
                      }
                      className="w-full px-3 py-2 border rounded"
                      placeholder={field.label}
                    />
                  )}
                </div>
              ))}

              {/* Remove button bottom-right */}
              <div className="flex justify-end mt-2">
                <button
                  onClick={() => removeEducationItem(idx)}
                  className="px-4 py-2 bg-red-600 text-white rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="flex justify-end">
            <button
              onClick={addEducationItem}
              className="px-4 py-2 bg-blue-600 text-white rounded "
            >
              + Add Education
            </button>
          </div>
        </div>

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

export default About;
