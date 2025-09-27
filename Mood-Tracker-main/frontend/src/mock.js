// Mock data for mood tracker app
export const moodEmojis = {
  happy: { emoji: '😊', label: 'Happy', color: '#FFD700' },
  sad: { emoji: '😢', label: 'Sad', color: '#4169E1' },
  angry: { emoji: '😠', label: 'Angry', color: '#FF4500' },
  tired: { emoji: '😴', label: 'Tired', color: '#9370DB' },
  excited: { emoji: '🤩', label: 'Excited', color: '#FF69B4' },
  anxious: { emoji: '😰', label: 'Anxious', color: '#FFA500' },
  calm: { emoji: '😌', label: 'Calm', color: '#32CD32' },
  confused: { emoji: '😕', label: 'Confused', color: '#A0522D' }
};

// Mock mood entries for demonstration
export const mockMoodEntries = [
  {
    id: 1,
    date: '2025-01-15',
    mood: 'happy',
    note: 'Had a great day at work! Completed the project successfully.',
    timestamp: '2025-01-15T14:30:00Z'
  },
  {
    id: 2,
    date: '2025-01-14',
    mood: 'tired',
    note: 'Long day, need more sleep.',
    timestamp: '2025-01-14T21:45:00Z'
  },
  {
    id: 3,
    date: '2025-01-13',
    mood: 'excited',
    note: 'Weekend plans with friends!',
    timestamp: '2025-01-13T16:20:00Z'
  },
  {
    id: 4,
    date: '2025-01-12',
    mood: 'calm',
    note: 'Peaceful morning meditation.',
    timestamp: '2025-01-12T08:15:00Z'
  },
  {
    id: 5,
    date: '2025-01-11',
    mood: 'anxious',
    note: 'Big presentation tomorrow.',
    timestamp: '2025-01-11T19:30:00Z'
  },
  {
    id: 6,
    date: '2025-01-10',
    mood: 'happy',
    note: 'Sunny day, went for a nice walk.',
    timestamp: '2025-01-10T12:00:00Z'
  },
  {
    id: 7,
    date: '2025-01-09',
    mood: 'sad',
    note: 'Missing family.',
    timestamp: '2025-01-09T20:15:00Z'
  },
  {
    id: 8,
    date: '2025-01-08',
    mood: 'happy',
    note: 'Great workout session!',
    timestamp: '2025-01-08T17:30:00Z'
  },
  {
    id: 9,
    date: '2025-01-07',
    mood: 'confused',
    note: 'Trying to figure out new software.',
    timestamp: '2025-01-07T11:45:00Z'
  },
  {
    id: 10,
    date: '2025-01-06',
    mood: 'excited',
    note: 'Started a new book series!',
    timestamp: '2025-01-06T22:00:00Z'
  }
];

// Mock local storage functions
export const saveMoodEntry = (entry) => {
  const existingEntries = JSON.parse(localStorage.getItem('moodEntries') || '[]');
  const newEntry = {
    ...entry,
    id: Date.now(),
    timestamp: new Date().toISOString()
  };
  const updatedEntries = [newEntry, ...existingEntries];
  localStorage.setItem('moodEntries', JSON.stringify(updatedEntries));
  return newEntry;
};

export const getMoodEntries = () => {
  const stored = localStorage.getItem('moodEntries');
  if (stored) {
    return JSON.parse(stored);
  }
  // Initialize with mock data if nothing exists
  localStorage.setItem('moodEntries', JSON.stringify(mockMoodEntries));
  return mockMoodEntries;
};

export const deleteMoodEntry = (id) => {
  const existingEntries = JSON.parse(localStorage.getItem('moodEntries') || '[]');
  const updatedEntries = existingEntries.filter(entry => entry.id !== id);
  localStorage.setItem('moodEntries', JSON.stringify(updatedEntries));
  return updatedEntries;
};