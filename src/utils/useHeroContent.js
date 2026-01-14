import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useEffect, useState } from "react";

const useHeroContent = () => {
  const [heroData, setHeroData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHero = async () => {
      const ref = doc(db, "siteContent", "hero");
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setHeroData(snap.data());
      }
      setLoading(false);
    };
    fetchHero();
  }, []);

  return { heroData, loading };
};

export default useHeroContent;
