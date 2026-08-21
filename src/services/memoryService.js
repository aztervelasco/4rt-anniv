import { defaultAlbums, defaultMemories } from '../data/gallery.js';

const STORAGE_ALBUMS_KEY = 'anniversary_albums_v2';
const STORAGE_MEMORIES_KEY = 'anniversary_memories_v2';
const ENDPOINT_KEY = 'anniversary_google_script_url';

const DEFAULT_SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbzoVnZa2Yf_jCJgpidQV4n45H2rVHj44Dy-Vc6B9cUXns4D_Smnl-AWowOhvzKpBkqrrQ/exec';

export function getScriptEndpoint() {
  return localStorage.getItem(ENDPOINT_KEY) || DEFAULT_SCRIPT_URL;
}

export function setScriptEndpoint(url) {
  if (url) {
    localStorage.setItem(ENDPOINT_KEY, url.trim());
  } else {
    localStorage.removeItem(ENDPOINT_KEY);
  }
}

/**
 * Fetch all albums and memories from Google Apps Script (or localStorage/defaults)
 */
export async function getGalleryData() {
  const endpoint = getScriptEndpoint();

  // 1. Get cached local data
  let cachedAlbums = defaultAlbums;
  let cachedMemories = defaultMemories;

  try {
    const rawAlbums = localStorage.getItem(STORAGE_ALBUMS_KEY);
    const rawMemories = localStorage.getItem(STORAGE_MEMORIES_KEY);
    if (rawAlbums) cachedAlbums = mergeItems(defaultAlbums, JSON.parse(rawAlbums));
    if (rawMemories) cachedMemories = mergeItems(defaultMemories, JSON.parse(rawMemories));
  } catch (err) {
    console.error('Error reading localStorage cache:', err);
  }

  // 2. If no endpoint configured, return cached
  if (!endpoint) {
    return { albums: cachedAlbums, memories: cachedMemories };
  }

  // 3. Fetch from Google Apps Script
  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (response.ok) {
      const result = await response.json();
      if (result.success && result.data) {
        const cloudAlbums = result.data.albums && result.data.albums.length > 0
          ? mergeItems(defaultAlbums, result.data.albums)
          : cachedAlbums;

        const cloudMemories = result.data.memories && result.data.memories.length > 0
          ? mergeItems(defaultMemories, result.data.memories)
          : cachedMemories;

        // Update local storage cache
        localStorage.setItem(STORAGE_ALBUMS_KEY, JSON.stringify(cloudAlbums));
        localStorage.setItem(STORAGE_MEMORIES_KEY, JSON.stringify(cloudMemories));

        return { albums: cloudAlbums, memories: cloudMemories };
      }
    }
  } catch (error) {
    console.warn('Could not fetch from Google Apps Script, using local cache:', error);
  }

  return { albums: cachedAlbums, memories: cachedMemories };
}

/**
 * Upload photo to Google Drive and append memory to Google Sheet
 */
export async function saveMemoryToAlbum({ albumId, imageBase64, caption, year, hiddenNote, aspectRatio, signature }) {
  const endpoint = getScriptEndpoint();

  const payload = {
    action: 'addMemory',
    albumId: albumId || 'album_2025',
    imageBase64,
    caption: caption || 'Special Memory',
    year: year || String(new Date().getFullYear()),
    hiddenNote: hiddenNote || '',
    signature: signature || 'Danica & Azter',
    aspectRatio: aspectRatio || 'aspect-square',
  };

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.success && result.data) {
        appendLocalItem(STORAGE_MEMORIES_KEY, result.data);
        return { success: true, memory: result.data };
      }
    } catch (error) {
      console.error('Cloud save failed:', error);
    }
  }

  // Fallback to local storage
  const localMemory = {
    id: 'mem_' + Date.now(),
    albumId: payload.albumId,
    src: imageBase64,
    alt: payload.caption,
    caption: payload.caption,
    year: payload.year,
    hiddenNote: payload.hiddenNote,
    signature: payload.signature,
    aspectRatio: payload.aspectRatio,
    createdAt: new Date().toISOString(),
  };
  appendLocalItem(STORAGE_MEMORIES_KEY, localMemory);
  return { success: true, memory: localMemory, localOnly: true };
}

/**
 * Create new Album/Folder in Google Sheet and Google Drive
 */
export async function createAlbumInCloud({ title, description, year, coverBase64, coverUrl }) {
  const endpoint = getScriptEndpoint();

  const payload = {
    action: 'createAlbum',
    title: title || 'New Album',
    description: description || '',
    year: year || String(new Date().getFullYear()),
    coverBase64: coverBase64 || '',
    coverUrl: coverUrl || '/images/photo1.jpg',
  };

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.success && result.data) {
        appendLocalItem(STORAGE_ALBUMS_KEY, result.data);
        return { success: true, album: result.data };
      }
    } catch (error) {
      console.error('Cloud create album failed:', error);
    }
  }

  // Fallback to local storage
  const localAlbum = {
    id: 'album_' + Date.now(),
    title: payload.title,
    description: payload.description,
    year: payload.year,
    coverUrl: coverBase64 || payload.coverUrl || '/images/photo1.jpg',
    createdAt: new Date().toISOString(),
  };
  appendLocalItem(STORAGE_ALBUMS_KEY, localAlbum);
  return { success: true, album: localAlbum, localOnly: true };
}

function appendLocalItem(key, newItem) {
  try {
    const raw = localStorage.getItem(key);
    const list = raw ? JSON.parse(raw) : [];
    const exists = list.some((item) => item.id === newItem.id);
    if (!exists) {
      list.push(newItem);
      localStorage.setItem(key, JSON.stringify(list));
    }
  } catch (err) {
    console.error(`Error saving item to ${key}:`, err);
  }
}

function mergeItems(defaults, customItems) {
  const map = new Map();
  defaults.forEach((item) => map.set(item.id, item));
  customItems.forEach((item) => map.set(item.id, item));
  return Array.from(map.values());
}
