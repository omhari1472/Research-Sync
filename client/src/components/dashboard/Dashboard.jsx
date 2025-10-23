import axios from 'axios';
import {
    ArrowRight,
    Clock,
    FileText,
    FolderKanban,
    GitBranch,
    Plus,
    Search,
    TrendingUp,
    Users,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../layout/Layout';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const email = sessionStorage.getItem('email');
  const userName = email?.split('@')[0] || 'User';

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await axios.post('http://localhost:8080/api/v1/getProject', {
          email: sessionStorage.getItem('email'),
        });
        if (res?.data) {
          setProjects(res.data.slice(0, 5)); // Show only recent 5
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const stats = [
    {
      title: 'Total Projects',
      value: projects.length,
      icon: <FolderKanban className="w-5 h-5" />,
      change: '+12%',
      changeType: 'positive',
    },
    {
      title: 'Active Collaborations',
      value: '3',
      icon: <Users className="w-5 h-5" />,
      change: '+5%',
      changeType: 'positive',
    },
    {
      title: 'Recent Commits',
      value: '24',
      icon: <GitBranch className="w-5 h-5" />,
      change: '+18%',
      changeType: 'positive',
    },
    {
      title: 'Papers Searched',
      value: '156',
      icon: <Search className="w-5 h-5" />,
      change: '+23%',
      changeType: 'positive',
    },
  ];

  const quickActions = [
    {
      title: 'Create New Project',
      description: 'Start a new research project and invite collaborators',
      icon: <Plus className="w-8 h-8" />,
      link: '/project',
      color: 'bg-primary',
      textColor: 'text-white',
    },
    {
      title: 'Join Project',
      description: 'Join an existing project using a room ID',
      icon: <Users className="w-8 h-8" />,
      link: '/project',
      color: 'bg-accent',
      textColor: 'text-white',
    },
    {
      title: 'Search Papers',
      description: 'Find relevant academic papers and citations',
      icon: <Search className="w-8 h-8" />,
      link: '/search',
      color: 'bg-green-500',
      textColor: 'text-white',
    },
    {
      title: 'View Logbook',
      description: 'Check version history and document changes',
      icon: <GitBranch className="w-8 h-8" />,
      link: '/project',
      color: 'bg-purple-500',
      textColor: 'text-white',
    },
  ];

  return (
    <Layout>
      <div className="container px-4 py-8 mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-slate-900">
            Welcome back, {userName}! 👋
          </h1>
          <p className="text-lg text-slate-600">
            Here's what's happening with your research projects today.
          </p>
        </div>
               
        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index} className="transition-shadow hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="p-2 rounded-lg bg-primary-50 text-primary">
                    {stat.icon}
        </div>
                  <Badge
                    variant={stat.changeType === 'positive' ? 'success' : 'secondary'}
                    className="text-xs"
                  >
                    <TrendingUp className="mr-1 w-3 h-3" />
                    {stat.change}
                  </Badge>
                </div>
                <div>
                  <p className="mb-1 text-sm text-slate-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
               
        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="mb-4 text-2xl font-bold text-slate-900">Quick Actions</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.link}>
                <Card className="h-full transition-all cursor-pointer hover:shadow-lg hover:scale-105">
                  <CardContent className="p-6">
                    <div className={`${action.color} ${action.textColor} p-3 rounded-lg inline-block mb-4`}>
                      {action.icon}
                </div>
                    <h3 className="mb-2 text-lg font-semibold text-slate-900">
                      {action.title}
                    </h3>
                    <p className="text-sm text-slate-600">{action.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Projects */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-slate-900">Recent Projects</h2>
            <Link to="/project">
              <Button variant="ghost">
                View All
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
                   
          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="mb-4 w-3/4 h-4 rounded bg-slate-200"></div>
                    <div className="w-1/2 h-3 rounded bg-slate-200"></div>
                  </CardContent>
                </Card>
              ))}
              </div>
          ) : projects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <Card key={index} className="transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="mb-2 text-lg">
                          {project.projectName}
                        </CardTitle>
                        <CardDescription className="font-mono text-xs">
                          Room ID: {project.projectId}
                        </CardDescription>
              </div>
                      <FileText className="w-5 h-5 text-slate-400" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center text-sm text-slate-600">
                        <Clock className="mr-1 w-4 h-4" />
                        <span>Updated recently</span>
                </div>
                      <Link to={`/text/documents/${project.projectId}`}>
                        <Button size="sm">
                          Open
                          <ArrowRight className="ml-2 w-3 h-3" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <FolderKanban className="mx-auto mb-4 w-12 h-12 text-slate-300" />
                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  No projects yet
                </h3>
                <p className="mb-4 text-slate-600">
                  Get started by creating your first research project
                </p>
                <Link to="/project">
                  <Button>
                    <Plus className="mr-2 w-4 h-4" />
                    Create Project
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}
