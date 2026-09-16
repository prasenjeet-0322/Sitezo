"use client";

import { useEffect, useState, Fragment } from 'react';
import Image from 'next/image';
import { db, auth } from '../../lib/firebase';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Loader2, LogOut, Search, ExternalLink, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { plans } from '../../lib/plans';

export default function AdminDashboard() {
  const router = useRouter();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'clients'));
        const clientsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        // Sort by created_at descending if available
        clientsData.sort((a, b) => {
          if (!a.created_at) return 1;
          if (!b.created_at) return -1;
          return new Date(b.created_at) - new Date(a.created_at);
        });
        setClients(clientsData);
      } catch (error) {
        console.error("Error fetching clients:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/admin/login');
  };

  const handleDelete = async (id, name) => {
    if (confirm(`Are you sure you want to delete the client "${name}"? This action cannot be undone.`)) {
      try {
        await deleteDoc(doc(db, 'clients', id));
        setClients(clients.filter(c => c.id !== id));
      } catch (error) {
        console.error("Error deleting client:", error);
        alert("Failed to delete client.");
      }
    }
  };

  // Stats computation
  const totalClients = clients.length;
  const templatesCount = clients.reduce((acc, client) => {
    const tpl = client.templateId || 'modern-minimal';
    acc[tpl] = (acc[tpl] || 0) + 1;
    return acc;
  }, {});

  // Search filtering
  const filteredClients = clients.filter(c => 
    (c.business_name || '').toLowerCase().includes(search.toLowerCase()) ||
    (c.slug || '').toLowerCase().includes(search.toLowerCase()) ||
    (c.ownerEmail || '').toLowerCase().includes(search.toLowerCase())
  );

  const [selectedIds, setSelectedIds] = useState([]);

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    if (confirm(`Are you sure you want to delete ${selectedIds.length} selected clients? This cannot be undone.`)) {
      try {
        setLoading(true);
        await Promise.all(selectedIds.map(id => deleteDoc(doc(db, 'clients', id))));
        setClients(clients.filter(c => !selectedIds.includes(c.id)));
        setSelectedIds([]);
      } catch (error) {
        console.error("Error deleting clients:", error);
        alert("Failed to delete some clients.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(filteredClients.map(c => c.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (e, id) => {
    if (e.target.checked) {
      setSelectedIds(prev => [...prev, id]);
    } else {
      setSelectedIds(prev => prev.filter(selectedId => selectedId !== id));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 animate-spin text-slate-900" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-24">
      {/* Navbar */}
      <nav className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Image src="/logo-transparent.png" alt="Sitezo" width={100} height={32} className="h-7 w-auto object-contain brightness-0 invert" />
          <span className="font-bold text-xl tracking-tight text-slate-300 border-l border-slate-700 pl-3">Admin</span>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">Total Users</h3>
            <div className="text-4xl font-extrabold text-slate-900">{totalClients}</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm md:col-span-3">
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">Templates Used</h3>
            <div className="flex flex-wrap gap-4">
              <div className="bg-blue-50 border border-blue-100 text-blue-800 px-4 py-2 rounded-xl flex items-center gap-2">
                <span className="font-semibold text-lg">{templatesCount['modern-minimal'] || 0}</span>
                <span className="text-sm font-medium">Modern Minimal</span>
              </div>
              <div className="bg-pink-50 border border-pink-100 text-pink-800 px-4 py-2 rounded-xl flex items-center gap-2">
                <span className="font-semibold text-lg">{templatesCount['bold-vibrant'] || 0}</span>
                <span className="text-sm font-medium">Bold & Vibrant</span>
              </div>
              <div className="bg-amber-50 border border-amber-100 text-amber-800 px-4 py-2 rounded-xl flex items-center gap-2">
                <span className="font-semibold text-lg">{templatesCount['elegant-classic'] || 0}</span>
                <span className="text-sm font-medium">Elegant Classic</span>
              </div>
            </div>
          </div>
        </div>

        {/* Clients Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold">Client Directory</h2>
              {selectedIds.length > 0 && (
                <button 
                  onClick={handleBulkDelete}
                  className="flex items-center gap-2 text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors border border-red-200"
                >
                  <Trash2 className="w-4 h-4" /> Delete ({selectedIds.length})
                </button>
              )}
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text"
                placeholder="Search clients..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-slate-200 text-sm font-semibold tracking-wide text-slate-500 uppercase">
                  <th className="px-6 py-4 w-12 text-center">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer"
                      onChange={handleSelectAll}
                      checked={filteredClients.length > 0 && selectedIds.length === filteredClients.length}
                    />
                  </th>
                  <th className="px-6 py-4">Business</th>
                  <th className="px-6 py-4">Template</th>
                  <th className="px-6 py-4">Plan</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredClients.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                      No clients found matching "{search}"
                    </td>
                  </tr>
                ) : (
                  filteredClients.map((client) => {
                    const isExpanded = expandedId === client.id;
                    const date = client.created_at ? new Date(client.created_at).toLocaleDateString() : 'N/A';
                    
                    return (
                      <Fragment key={client.id}>
                        <tr className={`hover:bg-slate-50 transition-colors cursor-pointer ${isExpanded ? 'bg-slate-50' : 'bg-white'}`} onClick={() => setExpandedId(isExpanded ? null : client.id)}>
                          <td className="px-6 py-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <input 
                              type="checkbox" 
                              className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer"
                              checked={selectedIds.includes(client.id)}
                              onChange={(e) => handleSelectOne(e, client.id)}
                            />
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-bold text-slate-900 text-lg">{client.business_name}</div>
                            <div className="text-sm text-slate-500">{client.ownerEmail}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                              {client.pages ? 'Modular Builder' : (client.templateId || 'modern-minimal')}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-col gap-1 items-start">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${client.planStatus === 'active' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                                {plans.find(p => p.id === client.planId)?.name || 'Pending Payment'}
                              </span>
                              {client.planStatus === 'active' && client.planExpiryDate && (
                                <span className="text-[10px] text-slate-500 font-medium">Exp: {new Date(client.planExpiryDate).toLocaleDateString()}</span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-3">
                              {client.slug && (
                                <a 
                                  href={`/site/${client.slug}`} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="p-2 text-slate-400 hover:text-blue-600 bg-white hover:bg-blue-50 rounded-lg border border-slate-200 transition-colors"
                                  title="View Live Site"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                </a>
                              )}
                              <button className="p-2 text-slate-400">
                                {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                              </button>
                            </div>
                          </td>
                        </tr>
                        {isExpanded && (
                          <tr className="bg-slate-50 border-b-4 border-slate-200">
                            <td colSpan="5" className="px-6 py-6 border-t border-slate-200">
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Details Column */}
                                <div className="space-y-4">
                                  <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase">Slug / URL</span>
                                    <div className="text-sm font-medium mt-1">/site/{client.slug}</div>
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase">Created</span>
                                    <div className="text-sm font-medium mt-1">{date}</div>
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase">Tagline</span>
                                    <div className="text-sm font-medium mt-1">{client.tagline || 'N/A'}</div>
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase">Plan Status</span>
                                    <div className="text-sm font-medium mt-1 capitalize">{client.planStatus || 'Pending'}</div>
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase">Custom Requirements</span>
                                    <div className="text-sm font-medium mt-1">{client.customRequirements || 'None'}</div>
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase">Contact Phone</span>
                                    <div className="text-sm font-medium mt-1">{client.contact_phone || 'N/A'}</div>
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase">Contact Email</span>
                                    <div className="text-sm font-medium mt-1">{client.contact_email || 'N/A'}</div>
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase">Theme Color</span>
                                    <div className="flex items-center gap-2 mt-1">
                                      <div className="w-4 h-4 rounded-full border border-slate-200" style={{ backgroundColor: client.theme_color || '#000' }} />
                                      <span className="text-sm font-medium uppercase">{client.theme_color || 'N/A'}</span>
                                    </div>
                                  </div>
                                </div>
                                
                                {/* Secondary Column */}
                                <div className="space-y-6">
                                  <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase">About Text</span>
                                    <div className="text-sm text-slate-600 mt-1 bg-white p-3 rounded-lg border border-slate-200">
                                      {client.about_text || 'No about text provided.'}
                                    </div>
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase">Services ({client.services?.length || 0})</span>
                                    <ul className="mt-2 space-y-2">
                                      {(client.services || []).map((s, i) => (
                                        <li key={i} className="bg-white p-3 rounded-lg border border-slate-200 text-sm flex justify-between items-start">
                                          <div>
                                            <div className="font-bold">{s.name}</div>
                                            <div className="text-slate-500 text-xs mt-0.5">{s.description}</div>
                                          </div>
                                          <div className="font-medium text-slate-900 bg-slate-100 px-2 py-1 rounded">{s.price}</div>
                                        </li>
                                      ))}
                                      {(!client.services || client.services.length === 0) && (
                                        <div className="text-sm text-slate-500 italic">No services listed.</div>
                                      )}
                                    </ul>
                                  </div>
                                  
                                  <div className="pt-4 flex justify-end">
                                    <button 
                                      onClick={() => handleDelete(client.id, client.business_name)}
                                      className="flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors"
                                    >
                                      <Trash2 className="w-4 h-4" /> Delete Client
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
