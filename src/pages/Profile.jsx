import { useState } from 'react';
import { User, Star, GitFork, Users, Settings, ExternalLink, Github } from 'lucide-react';
import { useStore } from '../data/store';
import UserAvatar from '../components/UserAvatar';
import Frame from '../components/Frame';
import ProjectCard from '../components/ProjectCard';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import ForkModal from '../components/ForkModal';

export default function Profile() {
  const { users, projects, store } = useStore();
  const [showForkModal, setShowForkModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Mock current user
  const currentUser = users[0];
  const userProjects = projects.filter(p => p.creatorUserId === currentUser?.userId);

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
    { label: 'Projects', value: userProjects.length, icon: GitFork },
    { label: 'Reputation', value: currentUser?.reputationScore || 0, icon: Star },
    { label: 'Collaborations', value: 5, icon: Users }
  ];

  const achievements = [
    { name: 'First Fork', description: 'Forked your first project', earned: true },
    { name: 'Collaborator', description: 'Invited someone to collaborate', earned: true },
    { name: 'Popular Creator', description: 'Project with 10+ forks', earned: false },
    { name: 'Community Helper', description: 'Helped 5+ community members', earned: false }
  ];

  return (
    <div className="p-lg space-y-xl max-w-screen-xl mx-auto">
      {/* Profile Header */}
      <Frame className="p-xl">
        <div className="flex flex-col md:flex-row gap-lg">
          <div className="flex flex-col items-center md:items-start gap-lg">
            <UserAvatar user={currentUser} size="large" showStatus />
            <div className="text-center md:text-left">
              <h1 className="text-2xl font-bold mb-sm">{currentUser?.username}</h1>
              <p className="text-gray-600 mb-md max-w-md">{currentUser?.bio}</p>
              <div className="flex items-center gap-md justify-center md:justify-start">
                {currentUser?.linkedAccounts?.github && (
                  <a
                    href={`https://github.com/${currentUser.linkedAccounts.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-sm text-sm text-gray-600 hover:text-primary"
                  >
                    <Github className="w-4 h-4" />
                    <span>{currentUser.linkedAccounts.github}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex-1">
            <div className="grid grid-cols-3 gap-lg mb-lg">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <Icon className="w-5 h-5 mx-auto mb-sm text-primary" />
                    <div className="text-xl font-bold">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-md">
              <PrimaryButton
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-sm justify-center"
              >
                <Settings className="w-4 h-4" />
                {isEditing ? 'Save Changes' : 'Edit Profile'}
              </PrimaryButton>
              <SecondaryButton className="flex items-center gap-sm justify-center">
                <ExternalLink className="w-4 h-4" />
                Share Profile
              </SecondaryButton>
            </div>
          </div>
        </div>
      </Frame>

      {/* Your Projects */}
      <div>
        <div className="flex items-center justify-between mb-lg">
          <h2 className="text-xl font-semibold">Your Projects</h2>
          <span className="px-sm py-1 bg-primary/20 text-primary text-xs rounded-sm">
            {userProjects.length} projects
          </span>
        </div>
        
        {userProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {userProjects.map(project => (
              <ProjectCard
                key={project.projectId}
                project={project}
                user={currentUser}
                onFork={handleFork}
              />
            ))}
          </div>
        ) : (
          <Frame className="p-xl text-center">
            <GitFork className="w-12 h-12 mx-auto mb-md text-gray-400" />
            <h3 className="text-lg font-medium mb-md">No projects yet</h3>
            <p className="text-gray-600 mb-lg">Start building your portfolio by creating or forking projects</p>
            <PrimaryButton>Browse Templates</PrimaryButton>
          </Frame>
        )}
      </div>

      {/* Achievements */}
      <div>
        <h2 className="text-xl font-semibold mb-lg">Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          {achievements.map((achievement, index) => (
            <Frame key={index} className={`p-lg ${achievement.earned ? 'border-accent' : 'opacity-60'}`}>
              <div className="flex items-center gap-md">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  achievement.earned ? 'bg-accent text-white' : 'bg-gray-200 text-gray-400'
                }`}>
                  <Star className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{achievement.name}</h3>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                  {achievement.earned && (
                    <span className="text-xs text-accent font-medium">Earned!</span>
                  )}
                </div>
              </div>
            </Frame>
          ))}
        </div>
      </div>

      {/* Activity Feed */}
      <Frame className="p-xl">
        <h2 className="text-xl font-semibold mb-lg">Recent Activity</h2>
        <div className="space-y-md">
          <div className="flex items-center gap-md p-md rounded-md bg-gray-50">
            <GitFork className="w-4 h-4 text-primary" />
            <span className="text-sm">You forked <strong>DeFi Dashboard</strong></span>
            <span className="text-xs text-gray-500 ml-auto">2 hours ago</span>
          </div>
          <div className="flex items-center gap-md p-md rounded-md bg-gray-50">
            <Users className="w-4 h-4 text-green-600" />
            <span className="text-sm">You collaborated on <strong>NFT Marketplace</strong></span>
            <span className="text-xs text-gray-500 ml-auto">1 day ago</span>
          </div>
          <div className="flex items-center gap-md p-md rounded-md bg-gray-50">
            <Star className="w-4 h-4 text-yellow-600" />
            <span className="text-sm">Your reputation increased by <strong>25 points</strong></span>
            <span className="text-xs text-gray-500 ml-auto">3 days ago</span>
          </div>
        </div>
      </Frame>

      <ForkModal
        project={selectedProject}
        isOpen={showForkModal}
        onClose={() => setShowForkModal(false)}
        onFork={handleForkConfirm}
      />
    </div>
  );
}