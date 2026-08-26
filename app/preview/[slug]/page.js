import { notFound } from "next/navigation";
import { db } from "../../../lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import VisualEditor from "../../../components/VisualEditor";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function PreviewPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  
  if (!slug) notFound();

  try {
    const q = query(collection(db, "clients"), where("slug", "==", slug));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) notFound();
    
    const doc = querySnapshot.docs[0];
    const data = { id: doc.id, ...doc.data() };
    
    if (!data.pages) {
      // Legacy sites don't support the visual editor
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Legacy Template</h2>
            <p className="text-slate-500 mb-4">This site uses an older template system and cannot be edited in the visual builder.</p>
            <a href="/dashboard" className="text-blue-600 font-bold hover:underline">Return to Dashboard</a>
          </div>
        </div>
      );
    }

    return <VisualEditor initialData={data} />;

  } catch (error) {
    console.error("Error fetching data on server:", error);
    notFound();
  }
}
