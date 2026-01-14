import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useState, useEffect } from "react";

const useAboutContent = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fectAbout = async () => {
      const ref = doc(db, "siteContent", "about");
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setAboutData(snap.data());
      }
      setLoading(false);
    };
    fectAbout();
  }, []);

  return { aboutData, loading };
};

export default useAboutContent;
