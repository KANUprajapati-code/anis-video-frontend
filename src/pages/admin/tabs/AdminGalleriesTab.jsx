import React, { useEffect, useState, useCallback } from 'react';
import { Copy, Upload, Trash2, Lock, Unlock, ExternalLink } from 'lucide-react';
import { api, getAdminAuthHeaders } from '../../../utils/api';

const EVENT_CATEGORIES = ['Wedding', 'Haldi', 'Mehndi', 'Reception', 'Family', 'Couple Portraits'];

export default function AdminGalleriesTab({ onStatsChange }) {
  const [galleries, setGalleries] = useState([]);
  const [selectedGallery, setSelectedGallery] = useState(null);
  const [galleryDetails, setGalleryDetails] = useState({ photos: [], logs: [] });
  const [uploadCategory, setUploadCategory] = useState('Wedding');
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState('');

  const [form, setForm] = useState({
    coupleNames: '',
    phoneNumber: '',
    email: '',
    city: 'Gujarat',
    weddingEventName: '',
    weddingLocation: 'Gujarat, India',
    password: '',
    expiresAt: '',
    allowDownload: true,
    allowBatchDownload: true,
  });

  const loadGalleries = useCallback(async () => {
    const { data } = await api.get('/admin/galleries', { headers: getAdminAuthHeaders() });
    setGalleries(data.galleries || []);
  }, []);

  const loadGalleryDetails = useCallback(async (id) => {
    const { data } = await api.get(`/admin/galleries/${id}`, { headers: getAdminAuthHeaders() });
    setSelectedGallery(data.gallery);
    setGalleryDetails({ photos: data.photos || [], logs: data.logs || [] });
  }, []);

  useEffect(() => {
    loadGalleries();
  }, [loadGalleries]);

  const handleCreateGallery = async (e) => {
    e.preventDefault();
    const { data } = await api.post(
      '/admin/galleries',
      {
        ...form,
        expiresAt: form.expiresAt || null,
      },
      { headers: getAdminAuthHeaders() }
    );
    setMsg(`Created private gallery: ${window.location.origin}${data.sharePath}`);
    setForm({
      coupleNames: '',
      phoneNumber: '',
      email: '',
      city: 'Gujarat',
      weddingEventName: '',
      weddingLocation: 'Gujarat, India',
      password: '',
      expiresAt: '',
      allowDownload: true,
      allowBatchDownload: true,
    });
    await loadGalleries();
    onStatsChange?.();
  };

  const handleToggle = async (gallery, field) => {
    await api.patch(
      `/admin/galleries/${gallery._id}`,
      { [field]: !gallery[field] },
      { headers: getAdminAuthHeaders() }
    );
    await loadGalleries();
    if (selectedGallery?._id === gallery._id) {
      await loadGalleryDetails(gallery._id);
    }
    onStatsChange?.();
  };

  const handleUploadPhotos = async (files) => {
    if (!selectedGallery || !files?.length) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('category', uploadCategory);
      Array.from(files).forEach((f) => fd.append('photos', f));
      const { data } = await api.post(`/admin/galleries/${selectedGallery._id}/photos`, fd, {
        headers: { ...getAdminAuthHeaders(), 'Content-Type': 'multipart/form-data' },
      });
      setMsg(`Uploaded ${data.uploadedCount} private photo(s) to ${uploadCategory}.`);
      await loadGalleryDetails(selectedGallery._id);
      await loadGalleries();
    } finally {
      setUploading(false);
    }
  };

  const handleDeletePhoto = async (photoId) => {
    await api.delete(`/admin/galleries/photos/${photoId}`, { headers: getAdminAuthHeaders() });
    if (selectedGallery) {
      await loadGalleryDetails(selectedGallery._id);
      await loadGalleries();
    }
  };

  return (
    <div className="space-y-8">
      {msg ? <div className="p-3 bg-[#171717] border border-[#D4B46A] text-xs text-[#D4B46A]">{msg}</div> : null}

      <section className="space-y-4">
        <h2 className="font-serif text-3xl text-[#F7F3E8]">Create Private Client Gallery</h2>
        <form onSubmit={handleCreateGallery} className="bg-[#171717] rajvadi-border p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            required
            placeholder="Couple Names (e.g., Parth & Vidhi)"
            value={form.coupleNames}
            onChange={(e) => setForm({ ...form, coupleNames: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <input
            required
            placeholder="Wedding Event Name (e.g., Royal Ahmedabad Wedding)"
            value={form.weddingEventName}
            onChange={(e) => setForm({ ...form, weddingEventName: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <input
            required
            placeholder="Phone Number"
            value={form.phoneNumber}
            onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <input
            placeholder="Client Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <input
            required
            type="password"
            placeholder="Gallery Access Password (min 4 chars)"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <input
            type="date"
            title="Optional Gallery Expiry Date"
            value={form.expiresAt}
            onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <label className="flex items-center gap-2 text-xs text-[#B6B0A5]">
            <input
              type="checkbox"
              checked={form.allowDownload}
              onChange={(e) => setForm({ ...form, allowDownload: e.target.checked })}
            />
            Allow Photo Downloads
          </label>
          <label className="flex items-center gap-2 text-xs text-[#B6B0A5]">
            <input
              type="checkbox"
              checked={form.allowBatchDownload}
              onChange={(e) => setForm({ ...form, allowBatchDownload: e.target.checked })}
            />
            Allow Batch ZIP Download
          </label>
          <button
            type="submit"
            className="bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold py-2.5"
          >
            Generate Secure Gallery Link
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <h3 className="font-serif text-2xl text-[#F7F3E8]">Client Galleries</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {galleries.map((g) => {
            const shareUrl = `${window.location.origin}/client-gallery/${g.galleryId}`;
            return (
              <div key={g._id} className="bg-[#171717] rajvadi-border p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-serif text-2xl text-white">{g.coupleNames}</p>
                    <p className="text-xs text-[#D4B46A]">
                      {g.weddingEventName} • {g.photoCount} photos
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(shareUrl);
                        setMsg(`Copied private link: ${shareUrl}`);
                      }}
                      className="p-2 border border-white/15 text-[#B6B0A5] hover:border-[#D4B46A]"
                      title="Copy Private Link"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={`/client-gallery/${g.galleryId}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 border border-white/15 text-[#D4B46A]"
                      title="Open Gallery"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => loadGalleryDetails(g._id)}
                    className="px-3 py-1.5 bg-[#D4B46A] text-[#0B0B0B] text-xs font-semibold"
                  >
                    Upload Photos / Logs
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggle(g, 'allowDownload')}
                    className="px-3 py-1.5 border border-white/15 text-xs text-[#B6B0A5]"
                  >
                    Downloads: {g.allowDownload ? 'Enabled' : 'Disabled'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggle(g, 'isRevoked')}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 border text-xs ${
                      g.isRevoked
                        ? 'border-red-500/50 text-red-300'
                        : 'border-emerald-500/40 text-emerald-300'
                    }`}
                  >
                    {g.isRevoked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                    {g.isRevoked ? 'Revoked' : 'Active'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {selectedGallery ? (
        <section className="bg-[#171717] rajvadi-border p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#D4B46A]">Managing Private Gallery</p>
              <h3 className="font-serif text-3xl text-white">{selectedGallery.coupleNames}</h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value)}
                className="bg-[#0B0B0B] border border-white/15 px-3 py-2 text-xs text-white"
              >
                {EVENT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                {uploading ? 'Uploading...' : 'Upload Private Photos'}
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleUploadPhotos(e.target.files)}
                />
              </label>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#D4B46A] mb-3">
              Uploaded Private Files ({galleryDetails.photos.length})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {galleryDetails.photos.map((p) => (
                <div key={p._id} className="p-2.5 bg-[#0B0B0B] border border-white/10 flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <p className="text-white truncate">{p.originalFilename}</p>
                    <p className="text-[#D4B46A] text-[10px]">{p.category}</p>
                  </div>
                  <button type="button" onClick={() => handleDeletePhoto(p._id)} className="text-red-400 p-1">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#D4B46A] mb-3">Recent Access Logs</h4>
            <div className="max-h-48 overflow-y-auto space-y-1 text-xs text-[#B6B0A5]">
              {galleryDetails.logs.map((log) => (
                <div key={log._id} className="flex justify-between bg-[#0B0B0B] px-3 py-1.5 border border-white/5">
                  <span>{log.action} {log.details ? `(${log.details})` : ''}</span>
                  <span>{new Date(log.createdAt).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
