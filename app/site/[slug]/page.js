import { notFound } from "next/navigation";
import { db } from "../../../lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import TemplateOne from "../../../components/TemplateOne";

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
    
    return <TemplateOne data={data} />;
  } catch (error) {
    console.error("Error fetching data on server:", error);
    notFound();
  }
}
