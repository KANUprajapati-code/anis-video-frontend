import React, { useEffect, useState, useCallback } from 'react';
import { Save, Trash2, Upload } from 'lucide-react';
import { api, getAdminAuthHeaders } from '../../../utils/api';
import { useSiteData } from '../../../context/SiteContext';

export default function AdminContentTab() {
  const { refreshSiteData } = useSiteData();
  const [settings, setSettings] = useState(null);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [msg, setMsg] = useState('');

  const [reviewForm, setReviewForm] = useState({
    clientName: '',
    coupleTitle: '',
    weddingLocation: '',
    quote: '',
    rating: 5,
    isVerifiedRealReview: true,
    isPublished: true,
  });

  const [reelForm, setReelForm] = useState({
    title: '',
    tag: 'GUJARAT',
    instagramPostUrl: '',
    posterImageUrl: '',
    videoUrl: '',
  });

  const loadContent = useCallback(async () => {
    const headers = getAdminAuthHeaders();
    const [sRes, svcRes, tRes] = await Promise.all([
      api.get('/admin/settings', { headers }),
      api.get('/admin/services', { headers }),
      api.get('/admin/testimonials', { headers }),
    ]);
    setSettings(sRes.data.settings);
    setServices(svcRes.data.services || []);
    setTestimonials(tRes.data.testimonials || []);
  }, []);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  const saveContentSettings = async (e) => {
    e.preventDefault();
    await api.put(
      '/admin/settings',
      {
        hero: settings.hero,
        about: settings.about,
        packages: settings.packages,
      },
      { headers: getAdminAuthHeaders() }
    );
    setMsg('Homepage, About & Package content updated.');
    refreshSiteData();
  };

  const toggleServiceConfirmed = async (svc) => {
    await api.patch(
      `/admin/services/${svc._id}`,
      { isConfirmed: !svc.isConfirmed },
      { headers: getAdminAuthHeaders() }
    );
    await loadContent();
    refreshSiteData();
  };

  const uploadAdminAsset = async (file, folder, onDone) => {
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', folder);
    const { data } = await api.post('/admin/upload', fd, {
      headers: { ...getAdminAuthHeaders(), 'Content-Type': 'multipart/form-data' },
    });
    onDone(data.url);
  };

  const uploadServiceCover = async (svc, file) => {
    await uploadAdminAsset(file, 'services', async (url) => {
      await api.patch(
        `/admin/services/${svc._id}`,
        { coverImage: { url, alt: svc.title } },
        { headers: getAdminAuthHeaders() }
      );
      setMsg(`Updated cover photo for ${svc.title}.`);
      await loadContent();
      refreshSiteData();
    });
  };

  const addReview = async (e) => {
    e.preventDefault();
    await api.post('/admin/testimonials', reviewForm, { headers: getAdminAuthHeaders() });
    setReviewForm({
      clientName: '',
      coupleTitle: '',
      weddingLocation: '',
      quote: '',
      rating: 5,
      isVerifiedRealReview: true,
      isPublished: true,
    });
    await loadContent();
    refreshSiteData();
  };

  const deleteReview = async (id) => {
    await api.delete(`/admin/testimonials/${id}`, { headers: getAdminAuthHeaders() });
    await loadContent();
    refreshSiteData();
  };

  const addInstagramReel = async (e) => {
    e.preventDefault();
    const rawUrl = reelForm.instagramPostUrl || '';
    const extracted = rawUrl.match(/https?:\/\/(?:www\.)?instagram\.com\/(?:reel|p|tv)\/[A-Za-z0-9_-]+\/?/);
    const cleanReel = {
      ...reelForm,
      instagramPostUrl: extracted ? extracted[0] : rawUrl,
    };
    const currentReels = settings?.social?.instagramReels || [];
    const nextReels = [...currentReels, cleanReel];
    const { data } = await api.put(
      '/admin/settings',
      { 'social.instagramReels': nextReels },
      { headers: getAdminAuthHeaders() }
    );
    setSettings(data.settings);
    setReelForm({ title: '', tag: 'GUJARAT', instagramPostUrl: '', posterImageUrl: '', videoUrl: '' });
    setMsg('Added Instagram / Vertical Reel card.');
    refreshSiteData();
  };

  const removeInstagramReel = async (idx) => {
    const currentReels = settings?.social?.instagramReels || [];
    const nextReels = currentReels.filter((_, i) => i !== idx);
    const { data } = await api.put(
      '/admin/settings',
      { 'social.instagramReels': nextReels },
      { headers: getAdminAuthHeaders() }
    );
    setSettings(data.settings);
    setMsg('Removed Reel card.');
    refreshSiteData();
  };

  if (!settings) return <div className="text-[#B6B0A5]">Loading content editor...</div>;

  return (
    <div className="space-y-10">
      {msg ? <div className="p-3 bg-[#171717] border border-[#D4B46A] text-xs text-[#D4B46A]">{msg}</div> : null}

      <form onSubmit={saveContentSettings} className="bg-[#171717] rajvadi-border p-6 space-y-5">
        <h2 className="font-serif text-3xl text-[#F7F3E8]">Homepage &amp; About Text</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">Hero Headline</label>
            <input
              value={settings.hero?.headline || ''}
              onChange={(e) => setSettings({ ...settings, hero: { ...settings.hero, headline: e.target.value } })}
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">Cultural Eyebrow</label>
            <input
              value={settings.hero?.culturalEyebrow || ''}
              onChange={(e) =>
                setSettings({ ...settings, hero: { ...settings.hero, culturalEyebrow: e.target.value } })
              }
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">Hero Subheading</label>
            <input
              value={settings.hero?.subheading || ''}
              onChange={(e) => setSettings({ ...settings, hero: { ...settings.hero, subheading: e.target.value } })}
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">About Brand Story</label>
            <textarea
              rows={3}
              value={settings.about?.brandStory || ''}
              onChange={(e) => setSettings({ ...settings, about: { ...settings.about, brandStory: e.target.value } })}
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">About Philosophy</label>
            <textarea
              rows={2}
              value={settings.about?.philosophy || ''}
              onChange={(e) => setSettings({ ...settings, about: { ...settings.about, philosophy: e.target.value } })}
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">
              Hero Background Image URL (Optional)
            </label>
            <div className="flex gap-2">
              <input
                value={settings.hero?.backgroundImageUrl || ''}
                onChange={(e) =>
                  setSettings({ ...settings, hero: { ...settings.hero, backgroundImageUrl: e.target.value } })
                }
                className="flex-1 bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
              />
              <label className="inline-flex items-center gap-1 px-3 py-2 border border-[#D4B46A] text-xs text-[#D4B46A] cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    uploadAdminAsset(e.target.files?.[0], 'hero', (url) =>
                      setSettings((prev) => ({ ...prev, hero: { ...prev.hero, backgroundImageUrl: url } }))
                    )
                  }
                />
              </label>
            </div>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">
              Hero Background Video MP4 URL (Optional)
            </label>
            <div className="flex gap-2">
              <input
                value={settings.hero?.backgroundVideoUrl || ''}
                onChange={(e) =>
                  setSettings({ ...settings, hero: { ...settings.hero, backgroundVideoUrl: e.target.value } })
                }
                className="flex-1 bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
              />
              <label className="inline-flex items-center gap-1 px-3 py-2 border border-[#D4B46A] text-xs text-[#D4B46A] cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Video
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  className="hidden"
                  onChange={(e) =>
                    uploadAdminAsset(e.target.files?.[0], 'hero', (url) =>
                      setSettings((prev) => ({ ...prev, hero: { ...prev.hero, backgroundVideoUrl: url } }))
                    )
                  }
                />
              </label>
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs uppercase tracking-widest text-[#B6B0A5] mb-1">
              Photographer Portrait Image URL (About Section)
            </label>
            <div className="flex gap-2">
              <input
                value={settings.about?.portraitUrl || ''}
                onChange={(e) =>
                  setSettings({ ...settings, about: { ...settings.about, portraitUrl: e.target.value } })
                }
                className="flex-1 bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
              />
              <label className="inline-flex items-center gap-1 px-3 py-2 border border-[#D4B46A] text-xs text-[#D4B46A] cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Portrait
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    uploadAdminAsset(e.target.files?.[0], 'about', (url) =>
                      setSettings((prev) => ({ ...prev, about: { ...prev.about, portraitUrl: url } }))
                    )
                  }
                />
              </label>
            </div>
          </div>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold"
        >
          <Save className="w-4 h-4" /> Save Website Content
        </button>
      </form>

      {/* Services Confirmation Toggle */}
      <div className="bg-[#171717] rajvadi-border p-6 space-y-4">
        <h3 className="font-serif text-2xl text-[#F7F3E8]">Manage Confirmed Services</h3>
        <p className="text-xs text-[#B6B0A5]">Only owner-confirmed services appear on the public website.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {services.map((svc) => (
            <div key={svc._id} className="p-3 bg-[#0B0B0B] border border-white/10 flex items-center justify-between gap-2">
              <span className="text-sm text-white truncate">{svc.title}</span>
              <div className="flex items-center gap-2 shrink-0">
                <label className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#D4B46A]/50 text-[11px] text-[#D4B46A] cursor-pointer">
                  <Upload className="w-3 h-3" /> Cover
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => uploadServiceCover(svc, e.target.files?.[0])}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => toggleServiceConfirmed(svc)}
                  className={`px-3 py-1 text-xs border ${
                    svc.isConfirmed
                      ? 'border-emerald-500/40 text-emerald-300'
                      : 'border-white/20 text-[#B6B0A5]'
                  }`}
                >
                  {svc.isConfirmed ? 'Confirmed (Public)' : 'Hidden'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Real Client Testimonials */}
      <div className="bg-[#171717] rajvadi-border p-6 space-y-5">
        <h3 className="font-serif text-2xl text-[#F7F3E8]">Verified Client Testimonials</h3>
        <form onSubmit={addReview} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            required
            placeholder="Client / Couple Name"
            value={reviewForm.clientName}
            onChange={(e) => setReviewForm({ ...reviewForm, clientName: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
          />
          <input
            placeholder="Wedding Location"
            value={reviewForm.weddingLocation}
            onChange={(e) => setReviewForm({ ...reviewForm, weddingLocation: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
          />
          <input
            placeholder="Event Type"
            value={reviewForm.coupleTitle}
            onChange={(e) => setReviewForm({ ...reviewForm, coupleTitle: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
          />
          <textarea
            required
            placeholder="Authentic client review text..."
            value={reviewForm.quote}
            onChange={(e) => setReviewForm({ ...reviewForm, quote: e.target.value })}
            className="md:col-span-2 bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
          />
          <button type="submit" className="bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold py-2.5">
            Publish Real Review
          </button>
        </form>

        <div className="space-y-2">
          {testimonials.map((t) => (
            <div key={t._id} className="p-3 bg-[#0B0B0B] border border-white/10 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-white">{t.clientName} ({t.weddingLocation})</p>
                <p className="text-xs text-[#B6B0A5] italic">“{t.quote}”</p>
              </div>
              <button type="button" onClick={() => deleteReview(t._id)} className="text-red-400 p-2">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Instagram Reels & Vertical 9:16 Showcase */}
      <div className="bg-[#171717] rajvadi-border p-6 space-y-5">
        <div>
          <h3 className="font-serif text-2xl text-[#F7F3E8]">Instagram Reels &amp; 9:16 Highlights</h3>
          <p className="text-xs text-[#B6B0A5] mt-1">
            Paste public Instagram Reel/Post URLs (e.g., https://www.instagram.com/reel/...) or upload a 9:16 cover image and MP4 reel.
          </p>
        </div>

        <form onSubmit={addInstagramReel} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            required
            placeholder="Reel Title (e.g., Kutch Pre-Wedding)"
            value={reelForm.title}
            onChange={(e) => setReelForm({ ...reelForm, title: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
          />
          <input
            placeholder="Tag (e.g., KUTCH • BRIDE)"
            value={reelForm.tag}
            onChange={(e) => setReelForm({ ...reelForm, tag: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
          />
          <input
            placeholder="Instagram Reel/Post URL (optional)"
            value={reelForm.instagramPostUrl}
            onChange={(e) => setReelForm({ ...reelForm, instagramPostUrl: e.target.value })}
            className="bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
          />
          <div className="flex gap-2">
            <input
              placeholder="Poster Image URL or Upload →"
              value={reelForm.posterImageUrl}
              onChange={(e) => setReelForm({ ...reelForm, posterImageUrl: e.target.value })}
              className="flex-1 bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
            />
            <label className="inline-flex items-center gap-1 px-3 py-2 border border-[#D4B46A] text-xs text-[#D4B46A] cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> Photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  uploadAdminAsset(e.target.files?.[0], 'reels', (url) =>
                    setReelForm((prev) => ({ ...prev, posterImageUrl: url }))
                  )
                }
              />
            </label>
          </div>
          <div className="flex gap-2">
            <input
              placeholder="MP4 Video URL or Upload →"
              value={reelForm.videoUrl}
              onChange={(e) => setReelForm({ ...reelForm, videoUrl: e.target.value })}
              className="flex-1 bg-[#0B0B0B] border border-white/15 px-3 py-2 text-sm text-white"
            />
            <label className="inline-flex items-center gap-1 px-3 py-2 border border-[#D4B46A] text-xs text-[#D4B46A] cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> MP4
              <input
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                className="hidden"
                onChange={(e) =>
                  uploadAdminAsset(e.target.files?.[0], 'reels', (url) =>
                    setReelForm((prev) => ({ ...prev, videoUrl: url }))
                  )
                }
              />
            </label>
          </div>
          <button type="submit" className="bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold py-2.5">
            Add Reel Card
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {(settings.social?.instagramReels || []).map((r, idx) => (
            <div key={r._id || idx} className="p-3 bg-[#0B0B0B] border border-white/10 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm text-white truncate">{r.title}</p>
                <p className="text-xs text-[#D4B46A] truncate">{r.tag} {r.instagramPostUrl ? `• ${r.instagramPostUrl}` : ''}</p>
              </div>
              <button type="button" onClick={() => removeInstagramReel(idx)} className="text-red-400 p-2 shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
