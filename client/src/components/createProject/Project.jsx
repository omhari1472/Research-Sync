import axios from 'axios';
import {
    ArrowRight,
    Check,
    Copy,
    FolderKanban,
    MoreVertical,
    Plus,
    Search,
    Users
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Layout } from '../layout/Layout';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

export default function Project() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('create');
  const [input, setInput] = useState('');
  const [projName, setProjName] = useState('');
  const [description, setDescription] = useState('');
  const [joinRoomId, setJoinRoomId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [projData, setProjData] = useState([]); 
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // Generate random room ID
  const generateRoomId = () => {
    const randomId = Math.random().toString(36).substring(2, 10).toUpperCase();
    setInput(randomId);
  };

  useEffect(() => {
    generateRoomId();
  }, []);

  useEffect(() => {
    async function getProjectDetails() {
      try {
        const res = await axios.post('http://localhost:8080/api/v1/getProject', {
          email: sessionStorage.getItem('email'),
        });
        if (res?.data) {
          setProjData(res.data);
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
    }
    getProjectDetails();
  }, []);

  const handleCreateProject = async () => {
    if (!projName.trim()) {
      toast.error('Please enter a project name');
      return;
    }

    setIsLoading(true);
    try {
      sessionStorage.setItem('roomID', JSON.stringify({ input, projName }));
      const email = sessionStorage.getItem('email');
      const data = { email, projectId: input, projectName: projName };
      await axios.post('http://localhost:8080/api/v1/storeProject', data);
      toast.success('Project created successfully!');
      setTimeout(() => navigate('/text'), 1000);
    } catch (error) {
      toast.error('Failed to create project');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleJoinProject = () => {
    if (!joinRoomId.trim()) {
      toast.error('Please enter a room ID');
      return;
    }
    navigate(`/text/documents/${joinRoomId}`);
  };

  const copyToClipboard = (text, projectId) => {
    navigator.clipboard.writeText(text);
    setCopiedId(projectId);
    toast.success('Room ID copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredProjects = projData.filter((project) =>
    project.projectName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout>
      <div className="container px-4 py-8 mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-slate-900">Projects</h1>
          <p className="text-lg text-slate-600">
            Create new projects or join existing ones to start collaborating.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Column - Create/Join Project */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <div className="flex px-6 pb-3 -mx-6 space-x-2 border-b border-slate-200">
                  <button
                    onClick={() => setActiveTab('create')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === 'create'
                        ? 'bg-primary text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Create Project
                  </button>
                  <button
                    onClick={() => setActiveTab('join')}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === 'join'
                        ? 'bg-primary text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Join Project
                  </button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeTab === 'create' ? (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="projectName">Project Name *</Label>
                      <Input
                        id="projectName"
            type="text"
            value={projName}
                        onChange={(e) => setProjName(e.target.value)}
                        placeholder="My Research Project"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description (Optional)</Label>
                      <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Brief description of your research..."
                        className="flex min-h-[80px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="roomId">Room ID</Label>
                      <div className="flex space-x-2">
                        <Input
                          id="roomId"
                          type="text"
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          placeholder="Auto-generated ID"
                          className="font-mono"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={generateRoomId}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-xs text-slate-500">
                        Share this ID with collaborators to invite them
                      </p>
        </div>

                    <Button
                      onClick={handleCreateProject}
            disabled={isLoading}
                      className="w-full"
                      size="lg"
          >
            {isLoading ? 'Creating...' : 'Create Project'}
                      {!isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="joinRoomId">Enter Room ID</Label>
                      <Input
                        id="joinRoomId"
                        type="text"
                        value={joinRoomId}
                        onChange={(e) => setJoinRoomId(e.target.value)}
                        placeholder="e.g., ABC123XY"
                        className="font-mono"
                      />
                      <p className="text-xs text-slate-500">
                        Ask the project owner for the room ID
                      </p>
        </div>

                    <Button onClick={handleJoinProject} className="w-full" size="lg">
                      <Users className="mr-2 w-4 h-4" />
                      Join Project
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - My Projects */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>My Projects</CardTitle>
                    <CardDescription>
                      {projData.length} project{projData.length !== 1 ? 's' : ''} total
                    </CardDescription>
                  </div>
                  <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 w-4 h-4 transform -translate-y-1/2 text-slate-400" />
                    <Input
                      type="text"
                      placeholder="Search projects..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {filteredProjects.length > 0 ? (
                  <div className="space-y-4">
                    {filteredProjects.map((project, index) => (
                      <Card key={index} className="transition-shadow hover:shadow-md">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center mb-2 space-x-3">
                                <FolderKanban className="w-5 h-5 text-primary" />
                                <h3 className="text-lg font-semibold text-slate-900">
                                  {project.projectName}
                                </h3>
                              </div>
                              <div className="flex items-center mb-3 space-x-2">
                                <Badge variant="secondary" className="font-mono text-xs">
                                  {project.projectId}
                                </Badge>
                                <button
                                  onClick={() =>
                                    copyToClipboard(project.projectId, project.projectId)
                                  }
                                  className="transition-colors text-slate-400 hover:text-primary"
                                >
                                  {copiedId === project.projectId ? (
                                    <Check className="w-4 h-4 text-green-500" />
                                  ) : (
                                    <Copy className="w-4 h-4" />
                                  )}
                                </button>
                              </div>
                              <p className="text-sm text-slate-600">
                                Created by {project.email}
                              </p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Link to={`/text/documents/${project.projectId}`}>
                                <Button size="sm">
                                  Open
                                  <ArrowRight className="ml-2 w-3 h-3" />
                                </Button>
                              </Link>
                              <Button size="sm" variant="ghost">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <FolderKanban className="mx-auto mb-4 w-12 h-12 text-slate-300" />
                    <h3 className="mb-2 text-lg font-semibold text-slate-900">
                      {searchQuery ? 'No projects found' : 'No projects yet'}
                    </h3>
                    <p className="mb-4 text-slate-600">
                      {searchQuery
                        ? 'Try adjusting your search'
                        : 'Create your first project to get started'}
                    </p>
                    {!searchQuery && (
                      <Button onClick={() => setActiveTab('create')}>
                        <Plus className="mr-2 w-4 h-4" />
                        Create Project
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
             </div>
        </div>
      </div>

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </Layout>
  );
}
