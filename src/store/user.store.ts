import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    name: '',
    plan: 'free',
    licenseActive: false,
  }),
  actions: {
    upgradePlan(plan: string) {
      this.plan = plan;
    },
  },
});
