import { defineStore } from 'pinia';

export const useProjectStore = defineStore('project', {
  state: () => ({
    projects: [] as { id: string; name: string; versions: string[] }[],
  }),
  actions: {
    addProject(name: string) {
      this.projects.push({ id: Date.now().toString(), name, versions: [] });
    },
  },
});
