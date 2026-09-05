// Returns the token string or null
export const getToken = () => localStorage.getItem("token") || null;

// Returns parsed userInfo object or null
export const getUserInfo = () => {
  try {
    const raw = localStorage.getItem("userInfo");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

// True only when both token AND userInfo exist
export const isAuthenticated = () => !!getToken() && !!getUserInfo();
