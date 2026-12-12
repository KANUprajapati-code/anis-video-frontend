import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2, Star, Upload } from 'lucide-react';
import { api, getAdminAuthHeaders, resolveMediaUrl } from '../../../utils/api';

const PORTFOLIO_CATEGORIES = [
  'Wedding',
  'Pre-Wedding',
  'Engagement',
  'Haldi',
  'Mehndi',
  'Reception',
  'Cinematic Films',
  'Wedding Albums',
];

const VIDEO_CATEGORIES = [
  'Wedding Film',
  'Highlight Teaser',
  'Pre-Wedding Film',
  'Traditional Ceremony',
  'Drone Reel',
];

export default function AdminPortfolioTab() {
  const [items, setItems] = useState([]);
  const [stories, setStories] = useState([]);
  const [videos, setVideos] = useState([]);
  const [uploading, setUploading] = useState(false);

  const [photoForm, setPhotoForm] = useState({
    title: '',
    category: 'Wedding',
    location: 'Gujarat, India',
    coupleName: '',
    imageUrl: '',
    altText: '',
    isFeatured: true,
  });

  const [storyForm, setStoryForm] = useState({
    title: '',
    coupleNames: '',
    weddingLocation: '',
    eventType: 'Gujarati Royal Wedding',
    eventDate: '',
    summary: '',
    coverImageUrl: '',
    isFeatured: true,
  });

  const [videoForm, setVideoForm] = useState({
    title: '',
    category: 'Wedding Film',
    coupleNames: '',
    location: 'Gujarat, India',
    sourceType: 'youtube',
    videoUrl: '',
    thumbnailUrl: '',
    isFeatured: true,
  });

  const loadAll = useCallback(async () => {
    const headers = getAdminAuthHeaders();
    const [p, s, v] = await Promise.all([
      api.get('/admin/portfolio', { headers }),
      api.get('/admin/stories', { headers }),
      api.get('/admin/videos', { headers }),
    ]);
    setItems(p.data.items || []);
    setStories(s.data.stories || []);
    setVideos(v.data.videos || []);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleFileUpload = async (file, folder, onDone) => {
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);
      const { data } = await api.post('/admin/upload', formData, {
        headers: { ...getAdminAuthHeaders(), 'Content-Type': 'multipart/form-data' },
      });
      onDone(data.url);
    } finally {
      setUploading(false);
    }
  };

  const handleBatchPortfolioUpload = async (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('folder', 'portfolio');
        const { data } = await api.post('/admin/upload', formData, {
          headers: { ...getAdminAuthHeaders(), 'Content-Type': 'multipart/form-data' },
        });
        const baseName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
        await api.post(
          '/admin/portfolio',
          {
            title: photoForm.title || baseName || 'Wedding Photograph',
            category: photoForm.category,
            location: photoForm.location || 'Gujarat, India',
            imageUrl: data.url,
            altText: baseName || photoForm.category,
            isFeatured: true,
          },
          { headers: getAdminAuthHeaders() }
        );
      }
      await loadAll();
    } finally {
      setUploading(false);
    }
  };

  const addPortfolio = async (e) => {
    e.preventDefault();
    await api.post('/admin/portfolio', photoForm, { headers: getAdminAuthHeaders() });
    setPhotoForm({ ...photoForm, title: '', coupleName: '', imageUrl: '', altText: '' });
    loadAll();
  };

  const toggleFeaturedPortfolio = async (item) => {
    await api.patch(
      `/admin/portfolio/${item._id}`,
      { isFeatured: !item.isFeatured },
      { headers: getAdminAuthHeaders() }
    );
    loadAll();
  };

  const deletePortfolio = async (id) => {
    await api.delete(`/admin/portfolio/${id}`, { headers: getAdminAuthHeaders() });
    loadAll();
  };

  const addStory = async (e) => {
    e.preventDefault();
    await api.post(
      '/admin/stories',
      {
        title: storyForm.title || storyForm.coupleNames,
        coupleNames: storyForm.coupleNames,
        weddingLocation: storyForm.weddingLocation,
        eventType: storyForm.eventType,
        eventDate: storyForm.eventDate || null,
        summary: storyForm.summary,
        coverImage: { url: storyForm.coverImageUrl, alt: storyForm.coupleNames },
        galleryImages: storyForm.coverImageUrl
          ? [{ url: storyForm.coverImageUrl, alt: storyForm.coupleNames, category: 'Wedding' }]
          : [],
        isFeatured: storyForm.isFeatured,
      },
      { headers: getAdminAuthHeaders() }
    );
    setStoryForm({ ...storyForm, title: '', coupleNames: '', weddingLocation: '', summary: '', coverImageUrl: '' });
    loadAll();
  };

  const deleteStory = async (id) => {
    await api.delete(`/admin/stories/${id}`, { headers: getAdminAuthHeaders() });
    loadAll();
  };

  const addVideo = async (e) => {
    e.preventDefault();
    await api.post('/admin/videos', videoForm, { headers: getAdminAuthHeaders() });
    setVideoForm({ ...videoForm, title: '', coupleNames: '', videoUrl: '', thumbnailUrl: '' });
    loadAll();
  };

  const deleteVideo = async (id) => {
    await api.delete(`/admin/videos/${id}`, { headers: getAdminAuthHeaders() });
    loadAll();
  };

  return (
    <div className="space-y-12">
      {/* 1. Portfolio Photos */}
      <section className="space-y-6">
        <h2 className="font-serif text-3xl text-[#F7F3E8]">Portfolio Photographs</h2>
        <form onSubmit={addPortfolio} className="bg-[#171717] rajvadi-border p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            required
            placeholder="Title (e.g., Mandap Varmala)"
            value={photoForm.title}
            onChange={(e) => setPhotoForm({ ...photoForm, title: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <select
            value={photoForm.category}
            onChange={(e) => setPhotoForm({ ...photoForm, category: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          >
            {PORTFOLIO_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <input
            placeholder="Location (e.g., Ahmedabad, Gujarat)"
            value={photoForm.location}
            onChange={(e) => setPhotoForm({ ...photoForm, location: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <div className="md:col-span-2 flex gap-2">
            <input
              required
              placeholder="Image URL or upload file →"
              value={photoForm.imageUrl}
              onChange={(e) => setPhotoForm({ ...photoForm, imageUrl: e.target.value })}
              className="flex-1 bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
            <label className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#D4B46A] text-xs text-[#D4B46A] cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> {uploading ? '...' : 'Upload'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleFileUpload(e.target.files?.[0], 'portfolio', (url) =>
                    setPhotoForm((prev) => ({ ...prev, imageUrl: url }))
                  )
                }
              />
            </label>
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold py-2.5"
          >
            <Plus className="w-4 h-4" /> Add Portfolio Item
          </button>
          <div className="md:col-span-3 pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#B6B0A5]">
              Have multiple wedding photos on your computer? Upload a batch straight to MongoDB:
            </p>
            <label className="inline-flex items-center gap-2 px-4 py-2 border border-[#D4B46A] text-xs uppercase tracking-wider text-[#D4B46A] cursor-pointer hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition">
              <Upload className="w-3.5 h-3.5" /> {uploading ? 'Uploading Batch...' : 'Bulk Upload Photos'}
              <input
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(e) => handleBatchPortfolioUpload(e.target.files)}
              />
            </label>
          </div>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item._id} className="bg-[#171717] rajvadi-border overflow-hidden">
              {item.imageUrl ? (
                <img src={resolveMediaUrl(item.imageUrl)} alt={item.title} className="w-full h-44 object-cover" />
              ) : null}
              <div className="p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm text-white truncate">{item.title}</p>
                  <p className="text-[11px] text-[#D4B46A]">{item.category}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleFeaturedPortfolio(item)}
                    className={`p-1.5 border ${item.isFeatured ? 'border-[#D4B46A] text-[#D4B46A]' : 'border-white/15 text-[#B6B0A5]'}`}
                    title="Toggle Featured"
                  >
                    <Star className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePortfolio(item._id)}
                    className="p-1.5 border border-red-500/40 text-red-400"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Wedding Stories */}
      <section className="space-y-6 pt-8 border-t border-white/10">
        <h2 className="font-serif text-3xl text-[#F7F3E8]">Wedding Stories</h2>
        <form onSubmit={addStory} className="bg-[#171717] rajvadi-border p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            required
            placeholder="Couple Names (e.g., Jaymin & Himanshi)"
            value={storyForm.coupleNames}
            onChange={(e) => setStoryForm({ ...storyForm, coupleNames: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <input
            required
            placeholder="Wedding Location (e.g., Kutch, Gujarat)"
            value={storyForm.weddingLocation}
            onChange={(e) => setStoryForm({ ...storyForm, weddingLocation: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <input
            type="date"
            value={storyForm.eventDate}
            onChange={(e) => setStoryForm({ ...storyForm, eventDate: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <div className="md:col-span-2 flex gap-2">
            <input
              placeholder="Cover Image URL or Upload →"
              value={storyForm.coverImageUrl}
              onChange={(e) => setStoryForm({ ...storyForm, coverImageUrl: e.target.value })}
              className="flex-1 bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
            <label className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#D4B46A] text-xs text-[#D4B46A] cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> Upload
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleFileUpload(e.target.files?.[0], 'stories', (url) =>
                    setStoryForm((prev) => ({ ...prev, coverImageUrl: url }))
                  )
                }
              />
            </label>
          </div>
          <button type="submit" className="bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold py-2.5">
            Publish Story
          </button>
          <textarea
            placeholder="Brief story summary..."
            value={storyForm.summary}
            onChange={(e) => setStoryForm({ ...storyForm, summary: e.target.value })}
            className="md:col-span-3 bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
          />
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stories.map((s) => (
            <div key={s._id} className="bg-[#171717] rajvadi-border p-4 flex items-center justify-between">
              <div>
                <p className="font-serif text-xl text-white">{s.coupleNames}</p>
                <p className="text-xs text-[#D4B46A]">{s.weddingLocation}</p>
              </div>
              <button type="button" onClick={() => deleteStory(s._id)} className="p-2 text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Cinematic Wedding Films */}
      <section className="space-y-6 pt-8 border-t border-white/10">
        <h2 className="font-serif text-3xl text-[#F7F3E8]">Wedding Films (YouTube / Vimeo / Self-Hosted)</h2>
        <form onSubmit={addVideo} className="bg-[#171717] rajvadi-border p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            required
            placeholder="Film Title"
            value={videoForm.title}
            onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          />
          <select
            value={videoForm.category}
            onChange={(e) => setVideoForm({ ...videoForm, category: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          >
            {VIDEO_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={videoForm.sourceType}
            onChange={(e) => setVideoForm({ ...videoForm, sourceType: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
          >
            <option value="youtube">YouTube</option>
            <option value="vimeo">Vimeo</option>
            <option value="self_hosted">Self-Hosted MP4</option>
          </select>
          <div className="md:col-span-2 flex gap-2">
            <input
              required
              placeholder="YouTube / Vimeo URL or Upload MP4 →"
              value={videoForm.videoUrl}
              onChange={(e) => setVideoForm({ ...videoForm, videoUrl: e.target.value })}
              className="flex-1 bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
            <label className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#D4B46A] text-xs text-[#D4B46A] cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> {uploading ? '...' : 'Upload MP4'}
              <input
                type="file"
                accept="video/mp4,video/quicktime,video/webm"
                className="hidden"
                onChange={(e) =>
                  handleFileUpload(e.target.files?.[0], 'films', (url) =>
                    setVideoForm((prev) => ({ ...prev, sourceType: 'self_hosted', videoUrl: url }))
                  )
                }
              />
            </label>
          </div>
          <div className="md:col-span-2 flex gap-2">
            <input
              placeholder="Optional Thumbnail Image URL or Upload →"
              value={videoForm.thumbnailUrl}
              onChange={(e) => setVideoForm({ ...videoForm, thumbnailUrl: e.target.value })}
              className="flex-1 bg-[#0B0B0B] border border-white/15 px-3 py-2.5 text-sm text-white"
            />
            <label className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-white/20 text-xs text-[#B6B0A5] cursor-pointer hover:border-[#D4B46A] hover:text-[#D4B46A]">
              <Upload className="w-3.5 h-3.5" /> Thumbnail
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleFileUpload(e.target.files?.[0], 'films', (url) =>
                    setVideoForm((prev) => ({ ...prev, thumbnailUrl: url }))
                  )
                }
              />
            </label>
          </div>
          <button type="submit" className="bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold py-2.5">
            Add Wedding Film
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {videos.map((v) => (
            <div key={v._id} className="bg-[#171717] rajvadi-border p-4 flex items-center justify-between">
              <div>
                <p className="font-serif text-xl text-white">{v.title}</p>
                <p className="text-xs text-[#D4B46A]">{v.category} • {v.sourceType}</p>
              </div>
              <button type="button" onClick={() => deleteVideo(v._id)} className="p-2 text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
