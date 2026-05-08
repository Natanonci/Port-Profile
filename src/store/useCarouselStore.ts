import { create } from 'zustand';

interface CarouselState {
  currentIndex: number;
  direction: number; // 1 for next, -1 for prev
  totalSlides: number;
  
  // Nested Projects State
  projectIndex: number;
  totalProjects: number;

  setSlide: (index: number) => void;
  nextSlide: () => void;
  prevSlide: () => void;
  
  setProjectIndex: (index: number) => void;
}

export const useCarouselStore = create<CarouselState>((set) => ({
  currentIndex: 0,
  direction: 1,
  totalSlides: 6, // Hero, About, Skills, Projects, Experience, Contact
  
  projectIndex: 0,
  totalProjects: 2, // 2 projects in constants.ts

  setSlide: (index: number) =>
    set((state) => {
      if (index === state.currentIndex) return state;
      return {
        currentIndex: index,
        direction: index > state.currentIndex ? 1 : -1,
      };
    }),
  nextSlide: () =>
    set((state) => ({
      currentIndex: (state.currentIndex + 1) % state.totalSlides,
      direction: 1,
    })),
  prevSlide: () =>
    set((state) => ({
      currentIndex: (state.currentIndex - 1 + state.totalSlides) % state.totalSlides,
      direction: -1,
    })),
    
  setProjectIndex: (index: number) => set({ projectIndex: index }),
}));
