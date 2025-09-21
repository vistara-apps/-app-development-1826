import { useState } from 'react';
import { GitFork, Users, TrendingUp, Plus } from 'lucide-react';
import { useStore } from '../data/store';
import ProjectCard from '../components/ProjectCard';
import Frame from '../components/Frame';
import PrimaryButton from '../components/PrimaryButton';
import ForkModal from '../components/ForkModal';

export default function Dashboard() {
  const { projects, users, templates, store } = useStore();
  const [showForkModal, setShowForkModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Mock current user
  const currentUser = users[0];

  const userProjects = projects.filter(p => p.creatorUserId === currentUser?.userId);
  const recentProjects = projects.slice(0, 4);

  const handleFork = (project) => {
    setSelectedProject(project);
    setShowForkModal(true);
  };

  const handleForkConfirm = (projectId, newName) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        store.forkProject(projectId, newName, currentUser?.userId);
        resolve();
      }, 1000);
    });
  };

  const stats = [
    { label: 'Your Projects', value: userProjects.length, icon: GitFork, color: 'text-blue-600' },
    { label: 'Collaborations', value: 5, icon: Users, color: 'text-green-600' },
    { label: 'Reputation Score', value: currentUser?.reputationScore || 0, icon: TrendingUp, color: 'text-purple-600' }
  ];

  return (
    <div className="p-lg space-y-xl max-w-screen-xl mx-auto">
      {/* Welcome Section */}
      <Frame className="p-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-lg">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-md">
              Welcome back, {currentUser?.username}! 👋
            </h1>
            <p className="text-gray-600">
              Ready to fork some projects and build something amazing?
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-md">
            <PrimaryButton className="flex items-center gap-sm">
              <Plus className="w-4 h-4" />
              New Project
            </PrimaryButton>
          </div>
        </div>
      </Frame>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Frame key={index} className="p-lg text-center">
              <Icon className={`w-8 h-8 mx-auto mb-md ${stat.color}`} />
              <div className="text-2xl font-bold mb-sm">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </Frame>
          );
        })}
      </div>

      {/* Your Projects */}
      <div>
        <div className="flex items-center justify-between mb-lg">
          <h2 className="text-xl font-semibold">Your Projects</h2>
          <button className="text-primary text-sm hover:underline">View All</button>
        </div>
        {userProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {userProjects.map(project => (
              <ProjectCard
                key={project.projectId}
                project={project}
                user={users.find(u => u.userId === project.creatorUserId)}
                onFork={handleFork}
              />
            ))}
          </div>
        ) : (
          <Frame className="p-xl text-center">
            <GitFork className="w-12 h-12 mx-auto mb-md text-gray-400" />
            <h3 className="text-lg font-medium mb-md">No projects yet</h3>
            <p className="text-gray-600 mb-lg">Start by forking an existing project or create your own</p>
            <PrimaryButton>Browse Templates</PrimaryButton>
          </Frame>
        )}
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex items-center justify-between mb-lg">
          <h2 className="text-xl font-semibold">Trending Projects</h2>
          <button className="text-primary text-sm hover:underline">Explore More</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
          {recentProjects.map(project => (
            <ProjectCard
              key={project.projectId}
              project={project}
              user={users.find(u => u.userId === project.creatorUserId)}
              variant="compact"
              onFork={handleFork}
            />
          ))}
        </div>
      </div>

      <ForkModal
        project={selectedProject}
        isOpen={showForkModal}
        onClose={() => setShowForkModal(false)}
        onFork={handleForkConfirm}
      />
    </div>
  );
}