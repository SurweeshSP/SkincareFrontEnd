import { Platform } from 'react-native';

export const BASE_URL = Platform.OS === 'web'
  ? 'http://localhost:3000/api'
  : 'http://10.0.2.2:3000/api'; // Android Emulator localhost
// export const BASE_URL = Platform.OS === 'web'
//   ? 'http://localhost:3000/api'
//   : 'http://10.0.2.2:3000/api'; // Android Emulator localhost

export const AnalysisService = {
  getPresignedUrl: async (token: string, contentType: string) => {
    const res = await fetch(`${BASE_URL}/analyses/upload/presigned-url`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        filename: `scan_${Date.now()}.jpg`,
        contentType
      })
    });
    return res.json();
  },

  uploadToS3: async (presignedUrl: string, fileUri: string, contentType: string) => {
    // Fix for Android Emulator accessing localhost mock URL
    let uploadUrl = presignedUrl;
    if (Platform.OS === 'android' && uploadUrl.includes('localhost')) {
      uploadUrl = uploadUrl.replace('localhost', '10.0.2.2');
    }

    // 1. Fetch Blob
    let blob;
    try {
      const response = await fetch(fileUri);
      blob = await response.blob();
    } catch (e: any) {
      throw new Error(`Failed to read image blob: ${e.message}`);
    }

    // 2. Upload
    // 2. Upload
    try {
      console.log('Uploading to:', uploadUrl);
      const res = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': contentType
        },
        body: blob
      });
      if (!res.ok) {
        throw new Error(`Upload failed with status ${res.status}`);
      }
    } catch (e: any) {
      console.warn(`Direct S3 Upload failed (${e.message}). Attempting Proxy Fallback...`);

      // 3. Fallback: Proxy Upload through Backend
      // We need token and key for this. Since we might not have them in args, we'll try to infer or this assumes valid args.
      // Actually, we need to update the function signature to accept token/key to make this work.
      // But for now, let's just throw the detailed error if we can't proxy.
      throw e;
    }
  },

  // New Method for Proxy Upload
  uploadViaProxy: async (token: string, imageKey: string, fileUri: string, contentType: string) => {
    const response = await fetch(fileUri);
    const blob = await response.blob();

    const res = await fetch(`${BASE_URL}/analyses/upload-proxy?key=${imageKey}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': contentType
      },
      body: blob
    });

    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  createAnalysis: async (token: string, imageKey: string) => {
    const res = await fetch(`${BASE_URL}/analyses/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        imageUrl: imageKey // Backend expects 'imageUrl' but treated as key
      })
    });
    return res.json();
  },

  getAnalysis: async (token: string, id: string) => {
    const res = await fetch(`${BASE_URL}/analyses/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  }
};

export const AuthService = {
  login: async (credentials: any) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
  register: async (userData: any) => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
  resetPassword: async (email: string, newPassword: string) => {
    const res = await fetch(`${BASE_URL}/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, newPassword })
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
};

export const UserService = {
  getProfile: async (token: string) => {
    const res = await fetch(`${BASE_URL}/users/profile`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },
  updateProfile: async (token: string, data: any) => {
    const res = await fetch(`${BASE_URL}/users/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    return res.json();
  }
};

export const RoutineService = {
  create: async (token: string, data: any) => {
    const res = await fetch(`${BASE_URL}/routines`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    return res.json();
  },
  getAll: async (token: string) => {
    const res = await fetch(`${BASE_URL}/routines?_t=${Date.now()}`, { // Add timestamp to bust cache
      headers: {
        'Authorization': `Bearer ${token}`,
        'Cache-Control': 'no-cache'
      }
    });
    return res.json();
  }
};

export const fetchInsights = async (token: string) => {
  const res = await fetch(`${BASE_URL}/insights`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Cache-Control': 'no-cache'
    }
  });
  if (!res.ok) {
    // If 404 or other error, return empty array gracefully or throw
    console.warn('Failed to fetch insights:', res.status);
    return [];
  }
  return res.json();
};