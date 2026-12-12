import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Lock,
  Download,
  CheckSquare,
  Square,
  Calendar,
  MapPin,
  ShieldCheck,
  LogOut,
  Archive,
} from 'lucide-react';
import { api, resolveMediaUrl } from '../utils/api';
import SeoHead from '../components/seo/SeoHead';
import Lightbox from '../components/common/Lightbox';

const CATEGORIES = ['All', 'Wedding', 'Haldi', 'Mehndi', 'Reception', 'Family', 'Couple Portraits'];

export default function ClientGalleryPage() {
  const { galleryId } = useParams();
  const storageKey = `ras_gallery_token_${galleryId}`;

  const [meta, setMeta] = useState(null);
  const [metaError, setMetaError] = useState('');
  const [token, setToken] = useState(() => sessionStorage.getItem(storageKey) || '');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [unlocking, setUnlocking] = useState(false);

  const [galleryDetails, setGalleryDetails] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);
  const [loadingPhotos, setLoadingPhotos] = useState(false);
  const [batchDownloading, setBatchDownloading] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  useEffect(() => {
    api
      .get(`/client-gallery/${galleryId}/meta`)
      .then((res) => setMeta(res.data.gallery))
      .catch((err) => setMetaError(err.response?.data?.message || 'Private gallery not found.'));
  }, [galleryId]);

  const fetchPhotos = useCallback(
    async (sessionToken, cat = 'All') => {
      if (!sessionToken) return;
      setLoadingPhotos(true);
      try {
        const { data } = await api.get(`/client-gallery/${galleryId}/photos`, {
          params: { category: cat },
          headers: { Authorization: `Bearer ${sessionToken}` },
        });
        setGalleryDetails(data.gallery);
        setPhotos(data.photos || []);
      } catch (err) {
        if (err.response?.status === 401 || err.response?.status === 403 || err.response?.status === 410) {
          sessionStorage.removeItem(storageKey);
          setToken('');
          setAuthError(err.response?.data?.message || 'Session expired. Please unlock again.');
        }
      } finally {
        setLoadingPhotos(false);
      }
    },
    [galleryId, storageKey]
  );

  useEffect(() => {
    if (token) {
      fetchPhotos(token, activeCategory);
    }
  }, [token, activeCategory, fetchPhotos]);

  const handleUnlock = async (e) => {
    e.preventDefault();
    setUnlocking(true);
    setAuthError('');
    try {
      const { data } = await api.post(`/client-gallery/${galleryId}/unlock`, { password });
      sessionStorage.setItem(storageKey, data.token);
      setToken(data.token);
      setGalleryDetails(data.gallery);
      setPassword('');
    } catch (err) {
      setAuthError(err.response?.data?.message || 'Unable to unlock gallery.');
    } finally {
      setUnlocking(false);
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem(storageKey);
    setToken('');
    setPhotos([]);
    setSelectedIds([]);
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleBatchDownload = async () => {
    if (!selectedIds.length) return;
    setBatchDownloading(true);
    try {
      const response = await api.post(
        `/client-gallery/${galleryId}/download-batch`,
        { photoIds: selectedIds },
        {
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'blob',
        }
      );
      const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = blobUrl;
      link.setAttribute('download', `${galleryDetails?.coupleNames || 'wedding'}-selection.zip`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      setAuthError(err.response?.data?.message || 'Batch download failed.');
    } finally {
      setBatchDownloading(false);
    }
  };

  const lightboxItems = photos.map((p) => ({
    src: resolveMediaUrl(p.signedViewUrl),
    downloadUrl: p.signedDownloadUrl ? resolveMediaUrl(p.signedDownloadUrl) : '',
    title: p.caption || p.originalFilename,
    category: p.category,
  }));

  if (metaError) {
    return (
      <>
        <SeoHead title="Private Gallery Unavailable" noIndex />
        <div className="min-h-screen bg-[#0B0B0B] flex flex-col items-center justify-center px-4 text-center">
          <Lock className="w-10 h-10 text-[#D4B46A] mb-4" />
          <h1 className="font-serif text-3xl text-[#F7F3E8]">Private Gallery Unavailable</h1>
          <p className="mt-2 text-sm text-[#B6B0A5]">{metaError}</p>
          <Link to="/" className="mt-6 text-xs uppercase tracking-[0.2em] text-[#D4B46A]">
            Return to Rajvadi Anish Sinh
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title={`${meta?.coupleNames || 'Private Wedding Gallery'} | Rajvadi Anish Sinh`}
        noIndex
      />

      <div className="min-h-screen bg-[#0B0B0B] text-white">
        {/* Header Bar */}
        <header className="border-b border-[#D4B46A]/20 bg-[#0B0B0B]/95 backdrop-blur sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#D4B46A] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Private Client Delivery
              </p>
              <h1 className="font-serif text-xl sm:text-2xl text-[#F7F3E8]">
                {meta?.coupleNames || 'Wedding Collection'} — {meta?.weddingEventName}
              </h1>
            </div>
            {token ? (
              <button
                type="button"
                onClick={handleLock}
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 text-xs uppercase tracking-widest text-[#B6B0A5] hover:border-[#D4B46A] hover:text-white transition"
              >
                <LogOut className="w-3.5 h-3.5" /> Lock Gallery
              </button>
            ) : null}
          </div>
        </header>

        {!token ? (
          <div className="max-w-md mx-auto px-4 py-24">
            <div className="bg-[#171717] rajvadi-border p-8 text-center space-y-5">
              <div className="w-12 h-12 mx-auto border border-[#D4B46A]/50 flex items-center justify-center text-[#D4B46A]">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#D4B46A]">
                  {meta?.weddingEventName || 'Private Wedding Gallery'}
                </p>
                <h2 className="font-serif text-3xl text-[#F7F3E8] mt-1">
                  {meta?.coupleNames || 'Loading...'}
                </h2>
                <div className="mt-2 flex items-center justify-center gap-4 text-xs text-[#B6B0A5]">
                  {meta?.weddingLocation ? (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#D4B46A]" /> {meta.weddingLocation}
                    </span>
                  ) : null}
                  {meta?.eventDate ? (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#D4B46A]" />{' '}
                      {new Date(meta.eventDate).toLocaleDateString('en-IN')}
                    </span>
                  ) : null}
                </div>
              </div>

              {meta?.isRevoked || meta?.isExpired ? (
                <div className="p-4 bg-red-950/60 border border-red-500/40 text-red-200 text-sm">
                  {meta.isRevoked
                    ? 'Access to this gallery has been revoked by the studio.'
                    : 'This private gallery has expired. Please contact Rajvadi Anish Sinh to renew access.'}
                </div>
              ) : (
                <form onSubmit={handleUnlock} className="space-y-4 text-left">
                  {authError ? (
                    <div className="p-3 bg-red-950/60 border border-red-500/40 text-red-200 text-xs">
                      {authError}
                    </div>
                  ) : null}
                  <div>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
                      Enter Gallery Password
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#0B0B0B] border border-white/15 px-4 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={unlocking}
                    className="w-full py-3.5 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F7F3E8] transition disabled:opacity-60"
                  >
                    {unlocking ? 'Verifying...' : 'Unlock Wedding Gallery'}
                  </button>
                </form>
              )}
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
            <div className="bg-[#171717] rajvadi-border p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-sm text-[#F7F3E8]">{galleryDetails?.welcomeNote}</p>
                <p className="text-xs text-[#B6B0A5] mt-1">
                  {photos.length} photographs shown •{' '}
                  {galleryDetails?.allowDownload
                    ? 'High-resolution downloads enabled'
                    : 'View-only mode (downloads disabled by studio)'}
                  {galleryDetails?.expiresAt
                    ? ` • Expires ${new Date(galleryDetails.expiresAt).toLocaleDateString('en-IN')}`
                    : ''}
                </p>
              </div>

              {galleryDetails?.allowDownload && galleryDetails?.allowBatchDownload ? (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIds(
                        selectedIds.length === photos.length ? [] : photos.map((p) => p._id)
                      )
                    }
                    className="px-4 py-2 border border-white/15 text-xs uppercase tracking-wider text-[#B6B0A5] hover:border-[#D4B46A]"
                  >
                    {selectedIds.length === photos.length && photos.length > 0
                      ? 'Deselect All'
                      : 'Select All'}
                  </button>
                  <button
                    type="button"
                    disabled={!selectedIds.length || batchDownloading}
                    onClick={handleBatchDownload}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.18em] font-semibold disabled:opacity-40"
                  >
                    <Archive className="w-4 h-4" />
                    {batchDownloading
                      ? 'Preparing ZIP...'
                      : `Download Selected (${selectedIds.length})`}
                  </button>
                </div>
              ) : null}
            </div>

            {/* Event-wise Categories */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setSelectedIds([]);
                  }}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition ${
                    activeCategory === cat
                      ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                      : 'bg-[#171717] text-[#B6B0A5] border-white/10 hover:border-[#D4B46A]/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {loadingPhotos ? (
              <div className="py-20 text-center text-[#B6B0A5]">Loading private photographs...</div>
            ) : photos.length === 0 ? (
              <div className="py-20 text-center bg-[#171717] rajvadi-border text-[#B6B0A5]">
                No photographs uploaded in this event category yet.
              </div>
            ) : (
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
                {photos.map((photo, idx) => {
                  const isSelected = selectedIds.includes(photo._id);
                  return (
                    <div
                      key={photo._id}
                      className="break-inside-avoid relative group bg-[#171717] rajvadi-border overflow-hidden"
                    >
                      <img
                        src={resolveMediaUrl(photo.signedViewUrl)}
                        alt={photo.caption || photo.originalFilename}
                        loading="lazy"
                        onClick={() => setLightboxIdx(idx)}
                        className="w-full h-auto object-cover cursor-pointer group-hover:scale-[1.02] transition duration-500"
                      />
                      <div className="p-3 bg-[#0B0B0B]/90 flex items-center justify-between gap-2 border-t border-white/5">
                        <div className="flex items-center gap-2 min-w-0">
                          {galleryDetails?.allowDownload && galleryDetails?.allowBatchDownload ? (
                            <button
                              type="button"
                              onClick={() => toggleSelect(photo._id)}
                              className="text-[#D4B46A] shrink-0"
                              aria-label="Select photo"
                            >
                              {isSelected ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                            </button>
                          ) : null}
                          <span className="text-[11px] uppercase tracking-wider text-[#B6B0A5] truncate">
                            {photo.category}
                          </span>
                        </div>

                        {galleryDetails?.allowDownload && photo.signedDownloadUrl ? (
                          <a
                            href={resolveMediaUrl(photo.signedDownloadUrl)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#D4B46A]/40 text-[10px] uppercase tracking-wider text-[#D4B46A] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
                          >
                            <Download className="w-3 h-3" /> Save
                          </a>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <Lightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={setLightboxIdx}
        canDownload={Boolean(galleryDetails?.allowDownload)}
      />
    </>
  );
}
