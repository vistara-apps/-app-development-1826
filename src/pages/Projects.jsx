import { useState } from 'react';
import { Search, Filter, GitFork, Plus } from 'lucide-react';
import { useStore } from '../data/store';
import ProjectCard from '../components/ProjectCard';
import Frame from '../components/Frame';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import ForkModal from '../components/ForkModal';

export default function Projects() {
  const { projects, users, templates, store } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [showTemplates, setShowTemplates] = useState(false);
  const [showForkModal, setShowForkModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Mock current user
  const currentUser = users[0];

  // Get all unique tags
  const allTags = [...new Set([
    ...projects.flatMap(p => p.tags),
    ...templates.flatMap(t => t.tags)
  ])];

  // Filter projects
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !selectedTag || project.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  // Filter templates
  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !selectedTag || template.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const handleFork = (project) => {
    setSelectedProject(project);
    setShowForkModal(true);
  };

  const handleForkTemplate = (template) => {
    const templateProject = {
      projectId: template.templateId,
      projectName: template.name,
      description: template.description,
      repositoryUrl: template.repositoryUrl,
      tags: template.tags
    };
    setSelectedProject(templateProject);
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

  return (
    <div className="p-lg space-y-xl max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-lg">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-md">Projects & Templates</h1>
          <p className="text-gray-600">
            Discover amazing projects to fork or start with a template
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-md">
          <SecondaryButton
            onClick={() => setShowTemplates(!showTemplates)}
            className="flex items-center gap-sm"
          >
            <Filter className="w-4 h-4" />
            {showTemplates ? 'Show Projects' : 'Show Templates'}
          </SecondaryButton>
          <PrimaryButton className="flex items-center gap-sm">
            <Plus className="w-4 h-4" />
            Create Project
          </PrimaryButton>
        </div>
      </div>

      {/* Search and Filters */}
      <Frame className="p-lg">
        <div className="flex flex-col md:flex-row gap-lg">
          <div className="flex-1 relative">
            <Search className="absolute left-md top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects and templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-md py-md border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="flex flex-wrap gap-sm">
            <button
              onClick={() => setSelectedTag('')}
              className={`px-md py-sm text-sm rounded-md transition-colors ${
                !selectedTag ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {allTags.slice(0, 6).map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag === selectedTag ? '' : tag)}
                className={`px-md py-sm text-sm rounded-md transition-colors ${
                  selectedTag === tag ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </Frame>

      {/* Content */}
      {showTemplates ? (
        <div>
          <div className="flex items-center gap-md mb-lg">
            <h2 className="text-xl font-semibold">Templates</h2>
            <span className="px-sm py-1 bg-accent/20 text-accent text-xs rounded-sm">
              {filteredTemplates.length} available
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {filteredTemplates.map(template => (
              <div key={template.templateId} className="card p-lg hover:shadow-lg transition-all duration-200">
                <div className="flex items-start justify-between mb-md">
                  <h3 className="font-semibold text-base">{template.name}</h3>
                  <button
                    onClick={() => handleForkTemplate(template)}
                    className="p-sm rounded-md hover:bg-gray-100 transition-colors text-primary"
                  >
                    <GitFork className="w-4 h-4" />
                  </button>
                </div>
                
                <p className="text-gray-600 text-sm mb-md line-clamp-2">
                  {template.description}
                </p>
                
                <div className="flex flex-wrap gap-sm mb-md">
                  {template.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="px-sm py-1 bg-gray-100 text-xs rounded-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <PrimaryButton
                  onClick={() => handleForkTemplate(template)}
                  className="w-full text-sm"
                >
                  Use Template
                </PrimaryButton>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-md mb-lg">
            <h2 className="text-xl font-semibold">Community Projects</h2>
            <span className="px-sm py-1 bg-primary/20 text-primary text-xs rounded-sm">
              {filteredProjects.length} projects
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {filteredProjects.map(project => (
              <ProjectCard
                key={project.projectId}
                project={project}
                user={users.find(u => u.userId === project.creatorUserId)}
                onFork={handleFork}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {(showTemplates ? filteredTemplates : filteredProjects).length === 0 && (
        <Frame className="p-xl text-center">
          <GitFork className="w-12 h-12 mx-auto mb-md text-gray-400" />
          <h3 className="text-lg font-medium mb-md">
            No {showTemplates ? 'templates' : 'projects'} found
          </h3>
          <p className="text-gray-600 mb-lg">
            Try adjusting your search terms or filters
          </p>
        </Frame>
      )}

      <ForkModal
        project={selectedProject}
        isOpen={showForkModal}
        onClose={() => setShowForkModal(false)}
        onFork={handleForkConfirm}
      />
    </div>
  );
}