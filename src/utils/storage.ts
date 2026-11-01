export interface UserProgress {
  completedLessons: string[];
  solvedPuzzles: string[];
  totalXp: number;
}

const STORAGE_KEY = 'kobraa_chess_progress_v1';

export function getStoredProgress(): UserProgress {
  if (typeof window === 'undefined') {
    return { completedLessons: [], solvedPuzzles: [], totalXp: 0 };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedLessons: [], solvedPuzzles: [], totalXp: 0 };
    return JSON.parse(raw);
  } catch {
    return { completedLessons: [], solvedPuzzles: [], totalXp: 0 };
  }
}

export function markLessonCompleted(lessonId: string): UserProgress {
  const current = getStoredProgress();
  if (!current.completedLessons.includes(lessonId)) {
    current.completedLessons.push(lessonId);
    current.totalXp += 50;
    saveProgress(current);
  }
  return current;
}

export function markPuzzleSolved(puzzleId: string, xpReward: number = 25): UserProgress {
  const current = getStoredProgress();
  if (!current.solvedPuzzles.includes(puzzleId)) {
    current.solvedPuzzles.push(puzzleId);
    current.totalXp += xpReward;
    saveProgress(current);
  }
  return current;
}

function saveProgress(data: UserProgress) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    // Trigger custom event so reactive components update across the tab
    window.dispatchEvent(new Event('kobraa-progress-updated'));
  } catch {
    // Ignore storage quota errors
  }
}
