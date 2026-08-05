import { create } from 'zustand'

export type Section = 'about' | 'skills' | 'projects' | 'experience' | 'resume' | 'achievements' | 'contact'

export interface WorkspaceState {
  currentSection: Section
  isInitialized: boolean
  hasEnteredWorkspace: boolean
  cameraPosition: { x: number; y: number; z: number }
  isAnimating: boolean
  hoveredItem: string | null
  selectedProject: number | null

  setCurrentSection: (section: Section) => void
  setIsInitialized: (value: boolean) => void
  setHasEnteredWorkspace: (value: boolean) => void
  setCameraPosition: (pos: { x: number; y: number; z: number }) => void
  setIsAnimating: (value: boolean) => void
  setHoveredItem: (id: string | null) => void
  setSelectedProject: (id: number | null) => void
  reset: () => void
}

const initialState = {
  currentSection: 'about' as Section,
  isInitialized: false,
  hasEnteredWorkspace: false,
  cameraPosition: { x: 0, y: 0, z: 10 },
  isAnimating: true,
  hoveredItem: null,
  selectedProject: null,
}

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  ...initialState,

  setCurrentSection: (section: Section) => set({ currentSection: section }),

  setIsInitialized: (value: boolean) => set({ isInitialized: value }),

  setHasEnteredWorkspace: (value: boolean) => set({ hasEnteredWorkspace: value }),

  setCameraPosition: (pos: { x: number; y: number; z: number }) => set({ cameraPosition: pos }),

  setIsAnimating: (value: boolean) => set({ isAnimating: value }),

  setHoveredItem: (id: string | null) => set({ hoveredItem: id }),

  setSelectedProject: (id: number | null) => set({ selectedProject: id }),

  reset: () => set(initialState),
}))
