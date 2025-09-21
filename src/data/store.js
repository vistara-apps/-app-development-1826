import { useState, useEffect } from 'react';

// Mock data store - in production, this would be connected to a real backend
class DataStore {
  constructor() {
    this.data = {
      users: [
        {
          userId: '1',
          username: 'alice_dev',
          profilePicUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
          bio: 'Full-stack developer passionate about React and Web3',
          reputationScore: 450,
          linkedAccounts: { github: 'alice-dev' }
        },
        {
          userId: '2',
          username: 'bob_designer',
          profilePicUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
          bio: 'UI/UX designer with 5+ years experience',
          reputationScore: 320,
          linkedAccounts: { github: 'bob-design' }
        }
      ],
      projects: [
        {
          projectId: '1',
          projectName: 'DeFi Dashboard',
          description: 'A comprehensive dashboard for tracking DeFi investments',
          repositoryUrl: 'https://github.com/alice-dev/defi-dashboard',
          templateId: '1',
          creatorUserId: '1',
          tags: ['React', 'Web3', 'DeFi'],
          status: 'active',
          forks: 23,
          collaborators: 3
        },
        {
          projectId: '2',
          projectName: 'NFT Marketplace',
          description: 'Modern NFT marketplace with clean UI',
          repositoryUrl: 'https://github.com/bob-design/nft-marketplace',
          templateId: '2',
          creatorUserId: '2',
          tags: ['React', 'NFT', 'Marketplace'],
          status: 'active',
          forks: 15,
          collaborators: 2
        }
      ],
      templates: [
        {
          templateId: '1',
          name: 'DeFi Starter Kit',
          description: 'Complete setup for DeFi applications with wallet integration',
          repositoryUrl: 'https://github.com/forkflow/defi-starter',
          tags: ['DeFi', 'Web3', 'React']
        },
        {
          templateId: '2',
          name: 'NFT Marketplace Template',
          description: 'Full-featured NFT marketplace template',
          repositoryUrl: 'https://github.com/forkflow/nft-template',
          tags: ['NFT', 'Marketplace', 'Web3']
        }
      ],
      marketplaceListings: [
        {
          listingId: '1',
          userId: '1',
          type: 'developer',
          description: 'Experienced React developer available for frontend work',
          price: '$50/hour',
          skills: ['React', 'TypeScript', 'Web3'],
          availability: 'Available'
        },
        {
          listingId: '2',
          userId: '2',
          type: 'designer',
          description: 'UI/UX designer specializing in modern web interfaces',
          price: '$40/hour',
          skills: ['Figma', 'UI Design', 'Prototyping'],
          availability: 'Available'
        }
      ],
      tasks: []
    };
    this.listeners = [];
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(listener => listener(this.data));
  }

  // Projects
  getProjects() {
    return this.data.projects;
  }

  getProject(id) {
    return this.data.projects.find(p => p.projectId === id);
  }

  forkProject(projectId, newName, userId) {
    const originalProject = this.getProject(projectId);
    if (!originalProject) return null;

    const newProject = {
      ...originalProject,
      projectId: Date.now().toString(),
      projectName: newName,
      creatorUserId: userId,
      status: 'active',
      forks: 0,
      collaborators: 1
    };

    this.data.projects.push(newProject);
    
    // Increment fork count of original
    originalProject.forks += 1;
    
    this.notify();
    return newProject;
  }

  // Templates
  getTemplates() {
    return this.data.templates;
  }

  // Users
  getUser(id) {
    return this.data.users.find(u => u.userId === id);
  }

  // Marketplace
  getMarketplaceListings() {
    return this.data.marketplaceListings;
  }

  // Tasks
  getTasks(projectId) {
    return this.data.tasks.filter(t => t.projectId === projectId);
  }

  addTask(task) {
    const newTask = {
      ...task,
      taskId: Date.now().toString(),
      status: 'open'
    };
    this.data.tasks.push(newTask);
    this.notify();
    return newTask;
  }
}

const store = new DataStore();

export function useStore() {
  const [data, setData] = useState(store.data);

  useEffect(() => {
    return store.subscribe(setData);
  }, []);

  return {
    ...data,
    store
  };
}

export default store;