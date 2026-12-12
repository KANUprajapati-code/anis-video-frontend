import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../utils/api';
import { initAnalytics } from '../utils/analytics';

const SiteContext = createContext(null);

const FALLBACK_SITE_DATA = {
  settings: {
    brandName: 'Rajvadi Anish Sinh',
    brandSecondaryHandle: 'JV Anish Photography',
    hero: {
      headline: 'Every Wedding Has a Story. We Capture Yours.',
      subheading: 'Wedding Photography & Cinematic Films Crafted to Preserve Your Most Beautiful Memories.',
      culturalEyebrow: 'Gujarat • Rajwadi Heritage • Destination Weddings',
    },
    about: {
      photographerName: 'Anish Sinh',
      headline: 'Rooted in Gujarat’s Royal Heritage, Crafted for Timeless Love Stories.',
      brandStory:
        'Rajvadi Anish Sinh brings together traditional Gujarati wedding warmth and refined editorial storytelling.',
      philosophy:
        'Unobtrusive candid observation paired with regal portraiture—preserving every ritual, tear, and blessing.',
      creativeApproach:
        'Calibrated natural-light portraiture, gimbal-stabilised cinema, and aerial drone storytelling.',
      teamInformation:
        'Led by Anish Sinh (collaborating with @jay_video__81) across Gujarat and Pan-India destinations.',
      experienceNote: 'Available across Gujarat and Pan-India destination weddings.',
    },
    contact: {
      whatsappNumber: import.meta.env.VITE_DEFAULT_WHATSAPP_NUMBER || '',
      phoneDisplay: '',
      businessEmail: '',
      studioAddress: 'Gujarat, India',
      servedLocations: ['Gujarat', 'Ahmedabad', 'Kutch', 'Vadodara', 'Surat', 'Rajkot', 'Udaipur'],
    },
    social: {
      instagramUrl: 'https://www.instagram.com/rajvadi__anish_sinh__81/',
      instagramHandle: '@rajvadi__anish_sinh__81',
      youtubeUrl: '',
      threadsUrl: 'https://www.threads.net/@rajvadi__anish_sinh__81',
    },
    packages: [],
    seo: {
      siteTitle: 'Rajvadi Anish Sinh | Wedding Photography & Cinematic Films in Gujarat',
      metaDescription:
        'Luxury Gujarati wedding photography, candid storytelling, cinematic wedding films, and bespoke wedding albums across Gujarat & India.',
      keywords: [
        'Wedding Photographer in Gujarat',
        'Wedding Photographer in Ahmedabad',
        'Gujarati Wedding Photography',
      ],
      canonicalBaseUrl: 'https://rajvadianishsinh.in',
    },
  },
  services: [],
  featuredPortfolio: [],
  featuredStories: [],
  featuredVideos: [],
  featuredAlbums: [],
  testimonials: [],
};

export function SiteProvider({ children }) {
  const [siteData, setSiteData] = useState(FALLBACK_SITE_DATA);
  const [loading, setLoading] = useState(true);

  const refreshSiteData = useCallback(async () => {
    try {
      const { data } = await api.get('/public/site-data');
      setSiteData({
        settings: data.settings || FALLBACK_SITE_DATA.settings,
        services: data.services || [],
        featuredPortfolio: data.featuredPortfolio || [],
        featuredStories: data.featuredStories || [],
        featuredVideos: data.featuredVideos || [],
        featuredAlbums: data.featuredAlbums || [],
        testimonials: data.testimonials || [],
      });
      if (data.settings?.seo) {
        initAnalytics(data.settings.seo);
      }
    } catch {
      // Keep graceful fallback when API is offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteContext.Provider value={{ ...siteData, loading, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSiteData must be used inside SiteProvider');
  return ctx;
}
