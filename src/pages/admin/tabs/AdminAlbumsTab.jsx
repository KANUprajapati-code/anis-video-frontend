import React, { useEffect, useState, useCallback } from 'react';
import { Trash2, Upload } from 'lucide-react';
import { api, getAdminAuthHeaders } from '../../../utils/api';

const ALBUM_CATEGORIES = [
  'Luxury Wedding Albums',
  'Traditional Albums',
  'Premium Leather Albums',
  'Acrylic Cover Albums',
  'Couple Photo Books',
  'Family Albums',
  'Wedding Frames',
];

export default function AdminAlbumsTab() {
  const [albums, setAlbums] = useState([]);
  const [form, setForm] = useState({
    title: '',
    category: 'Luxury Wedding Albums',
    description: '',
    coverStyle: '',
    materialPreset: 'leather',
    coverUrl: '',
  });

  const loadAlbums = useCallback(async () => {
    const { data } = await api.get('/admin/albums', { headers: getAdminAuthHeaders() });
    setAlbums(data.albums || []);
  }, []);

  useEffect(() => {
    loadAlbums();
  }, [loadAlbums]);

  const uploadCover = async (file) => {
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', 'albums');
    const { data } = await api.post('/admin/upload', fd, {
      headers: { ...getAdminAuthHeaders(), 'Content-Type': 'multipart/form-data' },
    });
    setForm((prev) => ({ ...prev, coverUrl: data.url }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post(
      '/admin/albums',
      {
        title: form.title,
        category: form.category,
        description: form.description,
        coverStyle: form.coverStyle || 'Bespoke Finish',
        materialPreset: form.materialPreset,
        coverImage: { url: form.coverUrl, alt: form.title },
      },
      { headers: getAdminAuthHeaders() }
    );
    setForm({ ...form, title: '', description: '', coverStyle: '', coverUrl: '' });
    loadAlbums();
  };

  const handleDelete = async (id) => {
    await api.delete(`/admin/albums/${id}`, { headers: getAdminAuthHeaders() });
    loadAlbums();
  };

  return (
    <div className="space-y-8">
      <h2 className="font-serif text-3xl text-[#F7F3E8]">Album Management</h2>
      <form onSubmit={handleCreate} className="bg-[#171717] rajvadi-border p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          required
          placeholder="Album Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
        >
          {ALBUM_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={form.materialPreset}
          onChange={(e) => setForm({ ...form, materialPreset: e.target.value })}
          className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
        >
          <option value="leather">3D Preset: Leather</option>
          <option value="acrylic">3D Preset: Acrylic</option>
          <option value="velvet">3D Preset: Royal Maroon</option>
          <option value="linen">3D Preset: Linen</option>
        </select>
        <input
          placeholder="Cover Style Note"
          value={form.coverStyle}
          onChange={(e) => setForm({ ...form, coverStyle: e.target.value })}
          className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
        />
        <div className="md:col-span-2 flex gap-2">
          <input
            placeholder="Cover Design Image URL or Upload →"
            value={form.coverUrl}
            onChange={(e) => setForm({ ...form, coverUrl: e.target.value })}
            className="flex-1 bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <label className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#D4B46A] text-xs text-[#D4B46A] cursor-pointer">
            <Upload className="w-3.5 h-3.5" /> Upload
            <input type="file" accept="image/*" className="hidden" onChange={(e) => uploadCover(e.target.files?.[0])} />
          </label>
        </div>
        <textarea
          required
          placeholder="Album description..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="md:col-span-2 bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
        />
        <button type="submit" className="bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold py-2.5">
          Add Album Sample
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {albums.map((a) => (
          <div key={a._id} className="bg-[#171717] rajvadi-border p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#D4B46A]">{a.category}</p>
              <p className="font-serif text-2xl text-white">{a.title}</p>
              <p className="text-xs text-[#B6B0A5] mt-1">{a.description}</p>
            </div>
            <button type="button" onClick={() => handleDelete(a._id)} className="text-red-400 p-2">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
