import { defineStore } from 'pinia';

export const useDesignStore = defineStore('design', {
  state: () => ({
    objective: '',
    driverId: '',
    constraints: { volume: 40, tuningFrequency: 45 },
  }),
  actions: {
    setObjective(obj: string) {
      this.objective = obj;
    },
  },
});
