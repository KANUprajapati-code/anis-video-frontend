import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  Image as ImageIcon,
  Lock,
  BookOpen,
  FileText,
  Settings,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { api, getAdminAuthHeaders } from '../../utils/api';
import SeoHead from '../../components/seo/SeoHead';
import AdminOverviewTab from './tabs/AdminOverviewTab';
import AdminEnquiriesTab from './tabs/AdminEnquiriesTab';
import AdminPortfolioTab from './tabs/AdminPortfolioTab';
import AdminGalleriesTab from './tabs/AdminGalleriesTab';
import AdminAlbumsTab from './tabs/AdminAlbumsTab';
import AdminContentTab from './tabs/AdminContentTab';
import AdminSettingsTab from './tabs/AdminSettingsTab';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'enquiries', label: 'Enquiries & Bookings', icon: Inbox },
  { id: 'portfolio', label: 'Portfolio & Films', icon: ImageIcon },
  { id: 'galleries', label: 'Private Client Galleries', icon: Lock },
  { id: 'albums', label: 'Albums', icon: BookOpen },
  { id: 'content', label: 'Website Content', icon: FileText },
  { id: 'settings', label: 'Settings & SEO', icon: Settings },
];

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [admin, setAdmin] = useState(null);
  const [overview, setOverview] = useState(null);

  const loadOverview = useCallback(async () => {
    try {
      const headers = getAdminAuthHeaders();
      const [meRes, ovRes] = await Promise.all([
        api.get('/admin/auth/me', { headers }),
        api.get('/admin/overview', { headers }),
      ]);
      setAdmin(meRes.data.admin);
      setOverview(ovRes.data);
    } catch {
      localStorage.removeItem('ras_admin_token');
      navigate('/admin/login');
    }
  }, [navigate]);

  useEffect(() => {
    if (!localStorage.getItem('ras_admin_token')) {
      navigate('/admin/login');
      return;
    }
    loadOverview();
  }, [navigate, loadOverview]);

  const handleLogout = () => {
    localStorage.removeItem('ras_admin_token');
    navigate('/admin/login');
  };

  if (!admin) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center text-[#B6B0A5]">
        Verifying studio session...
      </div>
    );
  }

  return (
    <>
      <SeoHead title="Studio Admin Dashboard | Rajvadi Anish Sinh" noIndex />
      <div className="min-h-screen bg-[#0B0B0B] text-white flex flex-col lg:flex-row">
        <aside className="lg:w-64 bg-[#171717] border-b lg:border-b-0 lg:border-r border-[#D4B46A]/20 p-5 flex flex-col justify-between">
          <div>
            <div className="pb-5 border-b border-white/10">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#D4B46A]">Studio Admin</p>
              <h1 className="font-serif text-2xl text-[#F7F3E8]">Rajvadi Anish Sinh</h1>
              <p className="text-xs text-[#B6B0A5] mt-1">{admin.name}</p>
            </div>

            <nav className="mt-5 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 text-xs uppercase tracking-wider whitespace-nowrap transition ${
                      active
                        ? 'bg-[#D4B46A] text-[#0B0B0B] font-semibold'
                        : 'text-[#B6B0A5] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-5 border-t border-white/10 flex lg:flex-col gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-3 py-2 border border-white/15 text-xs text-[#B6B0A5] hover:text-white"
            >
              <ExternalLink className="w-3.5 h-3.5" /> View Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3 py-2 border border-red-500/40 text-xs text-red-300 hover:bg-red-950/50"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </aside>

        <main className="flex-1 p-5 sm:p-8 lg:p-10 overflow-y-auto">
          {activeTab === 'overview' && <AdminOverviewTab overview={overview} />}
          {activeTab === 'enquiries' && <AdminEnquiriesTab onStatsChange={loadOverview} />}
          {activeTab === 'portfolio' && <AdminPortfolioTab />}
          {activeTab === 'galleries' && <AdminGalleriesTab onStatsChange={loadOverview} />}
          {activeTab === 'albums' && <AdminAlbumsTab />}
          {activeTab === 'content' && <AdminContentTab />}
          {activeTab === 'settings' && <AdminSettingsTab />}
        </main>
      </div>
    </>
  );
}
