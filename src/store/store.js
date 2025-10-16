import { create } from 'zustand'

const useCounterStore = create((set) => ({
    count: 0,
    name:"umid",

    increment: () => set((state) => ({count: state.count + 1})),
    decrement: () => set((state) => ({count: state.count - 1})),
    showName: () => set((state) => ({name: state.name = "azizbek"}))
}))
export default useCounterStore