import {
    ArrowRight,
    FileDown,
    FolderKanban,
    GitBranch,
    Search,
    Shield,
    Users
} from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

export default function LandingPage() {
  const features = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Real-time Collaboration',
      description: 'Work together seamlessly with multi-user editing powered by Socket.IO and Quill.js. See changes instantly across all connected users.',
    },
    {
      icon: <GitBranch className="h-8 w-8 text-primary" />,
      title: 'Version Control',
      description: 'Git-like commit system for research documents with timestamp tracking, commit messages, and document recovery capabilities.',
    },
    {
      icon: <Search className="h-8 w-8 text-primary" />,
      title: 'Bibliographic Search',
      description: 'Integrated Google Scholar search via SerpAPI. Find relevant academic papers with snippets and direct links.',
    },
    {
      icon: <FolderKanban className="h-8 w-8 text-primary" />,
      title: 'Project Management',
      description: 'Create and manage multiple research projects with room-based collaboration and unique project IDs.',
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: 'Secure & Private',
      description: 'JWT-based authentication with bcrypt encryption. Your research data is protected with industry-standard security.',
    },
    {
      icon: <FileDown className="h-8 w-8 text-primary" />,
      title: 'Export & Share',
      description: 'Generate PDFs from document segments, merge multiple sections, and export with custom styling and formatting.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Create Account',
      description: 'Sign up in seconds with your email or social accounts. Set up your researcher profile.',
    },
    {
      number: '02',
      title: 'Start Project',
      description: 'Create a new research project or join an existing one using a room ID. Invite collaborators.',
    },
    {
      number: '03',
      title: 'Collaborate',
      description: 'Write, edit, and review together in real-time. Track changes with version control.',
    },
    {
      number: '04',
      title: 'Publish',
      description: 'Export your research as a professionally formatted PDF. Share with the world.',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Active Researchers' },
    { value: '50K+', label: 'Projects Created' },
    { value: '1M+', label: 'Documents Edited' },
    { value: '99.9%', label: 'Uptime' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src="/favicon.png" alt="Research Sync" className="h-10 w-auto" />
              <span className="text-xl font-bold text-slate-900">Research Sync</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/login">
                <Button variant="ghost">Log In</Button>
              </Link>
              <Link to="/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Collaborative Research
            <span className="text-primary block mt-2">Made Simple</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Real-time collaboration for academic excellence. Streamline your research process with
            powerful tools for writing, version control, and bibliographic search.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/price">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 bg-white">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Everything You Need for Research
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Powerful features designed to streamline your research workflow and enhance collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mb-4">{feature.icon}</div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Get started with Research Sync in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-6xl font-bold text-primary-100 mb-4">{step.number}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-slate-600">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-primary-200" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Transform Your Research Workflow?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of researchers collaborating on Research Sync today.
          </p>
          <Link to="/signup">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-slate-100">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img src="/favicon.png" alt="Research Sync" className="h-8 w-auto" />
              <span className="text-lg font-bold text-slate-900">Research Sync</span>
            </div>
            <p className="text-sm text-slate-600">
              © {new Date().getFullYear()} Research Sync. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
