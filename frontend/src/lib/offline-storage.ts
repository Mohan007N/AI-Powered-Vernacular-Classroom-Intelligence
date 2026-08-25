/**
 * Offline-first IndexedDB / LocalStorage Cache & Sync Manager.
 * Enables zero-connectivity classroom usage in rural/tribal schools.
 */

const STORAGE_KEY_PREFIX = "kaksha_offline_";

export const offlineStorage = {
  isOfflineMode(): boolean {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(`${STORAGE_KEY_PREFIX}mode`) === "offline" || !navigator.onLine;
  },

  setOfflineMode(offline: boolean) {
    if (typeof window === "undefined") return;
    localStorage.setItem(`${STORAGE_KEY_PREFIX}mode`, offline ? "offline" : "online");
  },

  saveCachedLesson(lesson: any) {
    if (typeof window === "undefined") return;
    localStorage.setItem(`${STORAGE_KEY_PREFIX}lesson_${lesson.id}`, JSON.stringify(lesson));
  },

  getCachedLesson(lessonId: string): any | null {
    if (typeof window === "undefined") return null;
    const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}lesson_${lessonId}`);
    return raw ? JSON.parse(raw) : null;
  },

  queueOfflineSync(operation: { type: string; payload: any; timestamp: number }) {
    if (typeof window === "undefined") return;
    const queue = this.getOfflineQueue();
    queue.push(operation);
    localStorage.setItem(`${STORAGE_KEY_PREFIX}queue`, JSON.stringify(queue));
  },

  getOfflineQueue(): any[] {
    if (typeof window === "undefined") return [];
    const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}queue`);
    return raw ? JSON.parse(raw) : [];
  },

  clearOfflineQueue() {
    if (typeof window === "undefined") return;
    localStorage.removeItem(`${STORAGE_KEY_PREFIX}queue`);
  }
};
