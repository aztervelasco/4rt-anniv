import { initialGallery } from '../data/gallery.js';

const STORAGE_KEY = 'anniversary_custom_memories_v1';
const ENDPOINT_KEY = 'anniversary_google_script_url';

// Default endpoint from environment variable or deployed script
const DEFAULT_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbzoVnZa2Yf_jCJgpidQV4n45H2rVHj44Dy-Vc6B9cUXns4D_Smnl-AWowOhvzKpBkqrrQ/exec';

/**
 * Get the currently configured Google Apps Script Web App URL
 */
export function getScriptEndpoint() {
  return localStorage.getItem(ENDPOINT_KEY) || DEFAULT_SCRIPT_URL;
}

/**
 * Update the Google Apps Script Web App URL
 */
export function setScriptEndpoint(url) {
  if (url) {
    localStorage.setItem(ENDPOINT_KEY, url.trim());
  } else {
    localStorage.removeItem(ENDPOINT_KEY);
  }
}

/**
 * Fetch memories from Google Apps Script (or localStorage fallback)
 */
export async function getMemories() {
  const endpoint = getScriptEndpoint();

  // Load cached local memories first
  let cachedCustom = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) cachedCustom = JSON.parse(raw);
  } catch (err) {
    console.error('Error reading localStorage cache:', err);
  }

  // If no endpoint configured, return static + local cached items
  if (!endpoint) {
    return mergeMemories(initialGallery, cachedCustom);
  }

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    if (result.success && Array.isArray(result.data)) {
      // Update local storage with fresh cloud memories
      localStorage.setItem(STORAGE_KEY, JSON.stringify(result.data));
      return mergeMemories(initialGallery, result.data);
    }
  } catch (error) {
    console.warn('Could not fetch from Google Apps Script, falling back to cache:', error);
  }

  return mergeMemories(initialGallery, cachedCustom);
}

/**
 * Save a new memory (uploads photo to Google Drive & metadata to Google Sheet)
 */
export async function saveMemoryToCloud({ imageBase64, caption, year, hiddenNote, aspectRatio, signature }) {
  const endpoint = getScriptEndpoint();

  const payload = {
    imageBase64,
    caption: caption || 'Special Memory',
    year: year || String(new Date().getFullYear()),
    hiddenNote: hiddenNote || '',
    signature: signature || 'Danica & Azter',
    aspectRatio: aspectRatio || 'aspect-square'
  };

  // If endpoint is configured, send to Google Apps Script
  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8', // Prevents unnecessary preflight OPTIONS issues with Google Apps Script
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.success && result.data) {
        // Save to local cache as well
        appendLocalMemory(result.data);
        return { success: true, memory: result.data };
      } else {
        throw new Error(result.error || 'Unknown error saving to Google Cloud');
      }
    } catch (error) {
      console.error('Cloud save failed:', error);
      // Fallback: create a local-only memory with base64 so user doesn't lose their data
      const fallbackMemory = {
        id: 'local_' + Date.now(),
        src: imageBase64,
        alt: caption,
        caption,
        year,
        hiddenNote,
        signature: payload.signature,
        aspectRatio: payload.aspectRatio,
        createdAt: new Date().toISOString(),
        isLocalOnly: true
      };
      appendLocalMemory(fallbackMemory);
      return { 
        success: false, 
        error: error.message || 'Saved locally only (Cloud endpoint error)', 
        memory: fallbackMemory 
      };
    }
  }

  // If no endpoint configured, save locally
  const localMemory = {
    id: 'local_' + Date.now(),
    src: imageBase64,
    alt: caption,
    caption,
    year,
    hiddenNote,
    signature: payload.signature,
    aspectRatio: payload.aspectRatio,
    createdAt: new Date().toISOString(),
    isLocalOnly: true
  };
  appendLocalMemory(localMemory);
  return { success: true, memory: localMemory, localOnly: true };
}

function appendLocalMemory(newMem) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const exists = list.some(item => item.id === newMem.id);
    if (!exists) {
      list.push(newMem);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }
  } catch (err) {
    console.error('Error updating localStorage:', err);
  }
}

function mergeMemories(initial, cloudOrLocal) {
  const map = new Map();
  // Add initial static items
  initial.forEach(item => map.set(item.id, item));
  // Add/overwrite cloud items
  cloudOrLocal.forEach(item => map.set(item.id, item));
  return Array.from(map.values());
}
