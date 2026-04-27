// ─── UTILITY FUNCTIONS ────────────────────────────────────────────────────────

/**
 * Convert timestamps to human-readable "time ago" format
 * @param {string} dateStr - Date string to convert
 * @returns {string} Time ago format (e.g., "2m ago", "1h ago")
 */
export const getTimeAgo = (dateStr) => {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

/**
 * Get category styling information
 * @param {string} id - Category ID (organic, recyclable, hazardous, general)
 * @returns {object} Category styling object with color, pale, and label
 */
export const catStyle = (id) => {
  const map = {
    organic:    { color: "#16a34a", pale: "#dcfce7", label: "Organic" },
    recyclable: { color: "#0284c7", pale: "#e0f2fe", label: "Recyclable" },
    recycl:     { color: "#0284c7", pale: "#e0f2fe", label: "Recyclable" },
    hazardous:  { color: "#ea580c", pale: "#fff7ed", label: "Hazardous" },
    hazard:     { color: "#ea580c", pale: "#fff7ed", label: "Hazardous" },
    general:    { color: "#7c3aed", pale: "#f3e8ff", label: "General" },
  };
  return map[id] || map.general;
};

/**
 * Compress image to reduce file size
 * @param {File} file - Image file to compress
 * @returns {Promise<string>} Base64 encoded compressed image
 */
export const compressImage = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 300;
        let width = img.width;
        let height = img.height;

        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        
        const base64 = canvas.toDataURL("image/jpeg", 0.7);
        resolve(base64.split(",")[1]);
      };
    };
  });
};
