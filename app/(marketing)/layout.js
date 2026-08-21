import Navbar from '../../components/marketing/Navbar';
import Footer from '../../components/marketing/Footer';

export default function MarketingLayout({ children }) {
  return (
    <div className="min-h-screen bg-white selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <main>
        {children}
      </main>
      <Footer />
    </div>
  );
}
