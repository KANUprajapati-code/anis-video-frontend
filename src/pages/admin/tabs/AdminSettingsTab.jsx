import React, { useEffect, useState } from 'react';
import { Save, Upload } from 'lucide-react';
import { api, getAdminAuthHeaders } from '../../../utils/api';
import { useSiteData } from '../../../context/SiteContext';

export default function AdminSettingsTab() {
  const { refreshSiteData } = useSiteData();
  const [settings, setSettings] = useState(null);
  const [msg, setMsg] = useState('');
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });

  useEffect(() => {
    api
      .get('/admin/settings', { headers: getAdminAuthHeaders() })
      .then((res) => setSettings(res.data.settings));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    await api.put(
      '/admin/settings',
      {
        brandName: settings.brandName,
        logoUrl: settings.logoUrl,
        contact: settings.contact,
        social: settings.social,
        seo: settings.seo,
      },
      { headers: getAdminAuthHeaders() }
    );
    setMsg('Studio contact, social & SEO settings saved.');
    refreshSiteData();
  };

  const handleLogoUpload = async (file) => {
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', 'branding');
    const { data } = await api.post('/admin/upload', fd, {
      headers: { ...getAdminAuthHeaders(), 'Content-Type': 'multipart/form-data' },
    });
    setSettings((prev) => ({ ...prev, logoUrl: data.url }));
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    await api.post('/admin/auth/change-password', pwForm, { headers: getAdminAuthHeaders() });
    setPwForm({ currentPassword: '', newPassword: '' });
    setMsg('Admin password updated.');
  };

  if (!settings) return <div className="text-[#B6B0A5]">Loading settings...</div>;

  return (
    <div className="space-y-8">
      {msg ? <div className="p-3 bg-[#171717] border border-[#D4B46A] text-xs text-[#D4B46A]">{msg}</div> : null}

      <form onSubmit={handleSave} className="bg-[#171717] rajvadi-border p-6 space-y-6">
        <h2 className="font-serif text-3xl text-[#F7F3E8]">Studio, WhatsApp &amp; SEO Settings</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">Brand Name</label>
            <input
              value={settings.brandName || ''}
              onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">
              WhatsApp Number (with country code, e.g. 9198XXXXXXXX)
            </label>
            <input
              value={settings.contact?.whatsappNumber || ''}
              onChange={(e) =>
                setSettings({ ...settings, contact: { ...settings.contact, whatsappNumber: e.target.value } })
              }
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">Business Email</label>
            <input
              value={settings.contact?.businessEmail || ''}
              onChange={(e) =>
                setSettings({ ...settings, contact: { ...settings.contact, businessEmail: e.target.value } })
              }
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">Instagram URL</label>
            <input
              value={settings.social?.instagramUrl || ''}
              onChange={(e) =>
                setSettings({ ...settings, social: { ...settings.social, instagramUrl: e.target.value } })
              }
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
          </div>
          <div className="md:col-span-2 flex gap-2 items-end">
            <div className="flex-1">
              <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">Brand Logo URL</label>
              <input
                value={settings.logoUrl || ''}
                onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
              />
            </div>
            <label className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#D4B46A] text-xs text-[#D4B46A] cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> Upload Logo
              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleLogoUpload(e.target.files?.[0])} />
            </label>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">SEO Site Title</label>
            <input
              value={settings.seo?.siteTitle || ''}
              onChange={(e) => setSettings({ ...settings, seo: { ...settings.seo, siteTitle: e.target.value } })}
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">Google Analytics 4 ID</label>
            <input
              placeholder="G-XXXXXXXXXX"
              value={settings.seo?.googleAnalyticsId || ''}
              onChange={(e) =>
                setSettings({ ...settings, seo: { ...settings.seo, googleAnalyticsId: e.target.value } })
              }
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">Meta Pixel ID</label>
            <input
              value={settings.seo?.metaPixelId || ''}
              onChange={(e) => setSettings({ ...settings, seo: { ...settings.seo, metaPixelId: e.target.value } })}
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">
              Google Search Console Verification
            </label>
            <input
              value={settings.seo?.googleSearchConsoleVerification || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  seo: { ...settings.seo, googleSearchConsoleVerification: e.target.value },
                })
              }
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold"
        >
          <Save className="w-4 h-4" /> Save All Settings
        </button>
      </form>

      <form onSubmit={handlePasswordChange} className="bg-[#171717] rajvadi-border p-6 space-y-4">
        <h3 className="font-serif text-2xl text-[#F7F3E8]">Change Admin Password</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="password"
            required
            placeholder="Current Password"
            value={pwForm.currentPassword}
            onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <input
            type="password"
            required
            minLength={8}
            placeholder="New Password (min 8 chars)"
            value={pwForm.newPassword}
            onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <button type="submit" className="border border-[#D4B46A] text-[#D4B46A] text-xs uppercase tracking-widest">
            Update Password
          </button>
        </div>
      </form>
    </div>
  );
}
