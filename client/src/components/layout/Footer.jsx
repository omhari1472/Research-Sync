import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img src="/favicon.png" alt="Research Sync" className="h-10 w-auto" />
              <span className="text-xl font-bold text-slate-900">Research Sync</span>
            </div>
            <p className="text-sm text-slate-600 mb-4 max-w-md">
              A comprehensive collaborative research platform designed to streamline the research process
              through real-time collaboration, version control, and bibliographic search capabilities.
            </p>
            <div className="flex space-x-4">
              <button
                className="text-slate-400 hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </button>
              <button
                className="text-slate-400 hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </button>
              <button
                className="text-slate-400 hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </button>
              <button
                className="text-slate-400 hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/dashboard" className="text-sm text-slate-600 hover:text-primary transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/price" className="text-sm text-slate-600 hover:text-primary transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/project" className="text-sm text-slate-600 hover:text-primary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/search" className="text-sm text-slate-600 hover:text-primary transition-colors">
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <button className="text-sm text-slate-600 hover:text-primary transition-colors">
                  About
                </button>
              </li>
              <li>
                <button className="text-sm text-slate-600 hover:text-primary transition-colors">
                  Blog
                </button>
              </li>
              <li>
                <button className="text-sm text-slate-600 hover:text-primary transition-colors">
                  Contact
                </button>
              </li>
              <li>
                <button className="text-sm text-slate-600 hover:text-primary transition-colors">
                  Privacy
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-600">
            © {currentYear} Research Sync. All rights reserved.
          </p>
          <p className="text-sm text-slate-600 mt-2 md:mt-0">
            Built with ❤️ for the research community
          </p>
        </div>
      </div>
    </footer>
  );
};

