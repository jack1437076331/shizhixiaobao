/**
 * Application State Management using Zustand
 */

import { create } from 'zustand';
import { GENERATION_STATUS } from './constants.js';

export const useAppStore = create((set) => ({
  // API Keys
  imageApiKey: '',

  // Form Inputs
  theme: '',
  title: '',

  // Generation State
  generationStatus: GENERATION_STATUS.IDLE,
  taskId: null,
  generatedPrompt: null,
  generatedVocabulary: null,
  imageUrl: null,
  error: null,
  pollingAttempts: 0,

  // UI State
  showConfig: false,

  // Actions
  setImageApiKey: (key) => {
    set({ imageApiKey: key });
    localStorage.setItem('imageApiKey', key);
  },

  setTheme: (theme) => set({ theme }),
  setTitle: (title) => set({ title }),

  startGeneration: () => set({
    generationStatus: GENERATION_STATUS.GENERATING_PROMPT,
    error: null,
    generatedPrompt: null,
    generatedVocabulary: null,
    imageUrl: null,
    taskId: null,
    pollingAttempts: 0
  }),

  setGeneratingPrompt: (prompt, vocabulary) => set({
    generationStatus: GENERATION_STATUS.CREATING_TASK,
    generatedPrompt: prompt,
    generatedVocabulary: vocabulary
  }),

  setTaskCreated: (taskId) => set({
    generationStatus: GENERATION_STATUS.POLLING,
    taskId
  }),

  setPollingAttempts: (attempts) => set({ pollingAttempts: attempts }),

  setSuccess: (imageUrl) => set({
    generationStatus: GENERATION_STATUS.SUCCESS,
    imageUrl
  }),

  setError: (error) => set({
    generationStatus: GENERATION_STATUS.ERROR,
    error
  }),

  resetGeneration: () => set({
    generationStatus: GENERATION_STATUS.IDLE,
    taskId: null,
    generatedPrompt: null,
    generatedVocabulary: null,
    imageUrl: null,
    error: null,
    pollingAttempts: 0
  }),

  toggleConfig: () => set((state) => ({ showConfig: !state.showConfig })),

  // Initialize from localStorage
  hydrate: () => {
    const imageKey = localStorage.getItem('imageApiKey') || '';
    set({ imageApiKey: imageKey });
  }
}));
