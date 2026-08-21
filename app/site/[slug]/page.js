import { notFound } from "next/navigation";
import { db } from "../../../lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import ModernMinimal from "../../../components/templates/ModernMinimal";
import BoldVibrant from "../../../components/templates/BoldVibrant";
import ElegantClassic from "../../../components/templates/ElegantClassic";

// This runs on the server
export default async function DynamicSitePage({ params }) {
  const { slug } = await params;
  
  if (!slug) {
    notFound();
  }

  try {
    const q = query(collection(db, "clients"), where("slug", "==", slug));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      notFound();
    }
    
    const doc = querySnapshot.docs[0];
    const data = { id: doc.id, ...doc.data() };
    
    switch (data.templateId) {
      case 'bold-vibrant':
        return <BoldVibrant data={data} />;
      case 'elegant-classic':
        return <ElegantClassic data={data} />;
      case 'modern-minimal':
      default:
        return <ModernMinimal data={data} />;
    }
  } catch (error) {
    console.error("Error fetching data on server:", error);
    notFound();
  }
}
