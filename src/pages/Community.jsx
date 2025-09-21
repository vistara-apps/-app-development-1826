import { useState } from 'react';
import { Users, Star, MessageSquare, Award, TrendingUp } from 'lucide-react';
import { useStore } from '../data/store';
import UserAvatar from '../components/UserAvatar';
import Frame from '../components/Frame';
import ProjectCard from '../components/ProjectCard';
import ForkModal from '../components/ForkModal';

export default function Community() {
  const { users, projects, store } = useStore();
  const [showForkModal, setShowForkModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Mock current user
  const currentUser = users[0];

  // Sort users by reputation
  const topUsers = [...users].sort((a, b) => b.reputationScore - a.reputationScore);
  
  // Get featured projects (most forked)
  const featuredProjects = [...projects].sort((a, b) => b.forks - a.forks).slice(0, 4);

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

  const communityStats = [
    { label: 'Active Builders', value: 1234, icon: Users, color: 'text-blue-600' },
    { label: 'Projects Created', value: 567, icon: TrendingUp, color: 'text-green-600' },
    { label: 'Successful Forks', value: 890, icon: Star, color: 'text-yellow-600' },
    { label: 'Collaborations', value: 234, icon: MessageSquare, color: 'text-purple-600' }
  ];

  return (
    <div className="p-lg space-y-xl max-w-screen-xl mx-auto">
      {/* Header */}
      <Frame className="p-xl text-center">
        <h1 className="text-2xl md:text-3xl font-bold mb-md">Community Hub</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Connect with fellow builders, discover inspiring projects, and grow your reputation in the Forkflow community
        </p>
      </Frame>

      {/* Community Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-lg">
        {communityStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Frame key={index} className="p-lg text-center">
              <Icon className={`w-6 h-6 mx-auto mb-md ${stat.color}`} />
              <div className="text-xl font-bold mb-sm">{stat.value.toLocaleString()}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </Frame>
          );
        })}
      </div>

      {/* Top Contributors */}
      <div>
        <div className="flex items-center gap-md mb-lg">
          <Award className="w-5 h-5 text-yellow-600" />
          <h2 className="text-xl font-semibold">Top Contributors</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {topUsers.map((user, index) => (
            <Frame key={user.userId} className="p-lg">
              <div className="flex items-center gap-md mb-md">
                <div className="relative">
                  <UserAvatar user={user} size="large" />
                  {index < 3 && (
                    <div className={`absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                      index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-amber-600'
                    }`}>
                      {index + 1}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{user.username}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{user.bio}</p>
                  <div className="flex items-center gap-sm mt-sm">
                    <Star className="w-3 h-3 text-yellow-500" />
                    <span className="text-sm font-medium">{user.reputationScore}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-md border-t border-border">
                <div className="text-xs text-gray-600">
                  {projects.filter(p => p.creatorUserId === user.userId).length} projects
                </div>
                <button className="text-primary text-sm hover:underline">
                  View Profile
                </button>
              </div>
            </Frame>
          ))}
        </div>
      </div>

      {/* Featured Projects */}
      <div>
        <div className="flex items-center gap-md mb-lg">
          <TrendingUp className="w-5 h-5 text-green-600" />
          <h2 className="text-xl font-semibold">Featured Projects</h2>
          <span className="px-sm py-1 bg-green-100 text-green-700 text-xs rounded-sm">
            Most Forked
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
          {featuredProjects.map(project => (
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

      {/* Community Guidelines */}
      <Frame className="p-xl">
        <div className="flex items-center gap-md mb-lg">
          <Users className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold">Community Guidelines</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <div>
            <h3 className="font-medium mb-md">Building Reputation</h3>
            <ul className="space-y-sm text-sm text-gray-600">
              <li>• Create high-quality, well-documented projects</li>
              <li>• Actively collaborate and help others</li>
              <li>• Share knowledge through comments and feedback</li>
              <li>• Fork responsibly and give credit to original creators</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium mb-md">Community Values</h3>
            <ul className="space-y-sm text-sm text-gray-600">
              <li>• Open-source collaboration and knowledge sharing</li>
              <li>• Respectful communication and constructive feedback</li>
              <li>• Innovation through iteration and improvement</li>
              <li>• Supporting each other's growth and success</li>
            </ul>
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