import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  GitCommit,
  History,
  Settings,
  Users
} from 'lucide-react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';
import React, { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { io } from 'socket.io-client';
import { SOCKET_URL } from '../config/api';
import { getWordCount } from '../lib/utils';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

const SAVE_INTERVAL = 2000;
const TOOLBAR_OPTIONS = [
  [{ header: [1, 2, 3, false] }],
  ['bold', 'italic', 'underline', 'strike'],
  [{ list: 'ordered' }, { list: 'bullet' }],
  ['link', 'image'],
  [{ align: [] }],
  ['clean'],
];

const TextEditor = () => {
  const { id: documentId } = useParams();
  const [socket, setSocket] = useState(null);
  const [activeSegment, setActiveSegment] = useState(1);
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true);
  const [activeRightTab, setActiveRightTab] = useState('metadata');
  const [projectName, setProjectName] = useState('Research Paper');
  const [isEditingName, setIsEditingName] = useState(false);
  const [wordCounts, setWordCounts] = useState({});

  const segments = [
    { id: 1, name: 'Introduction', icon: <FileText className="w-4 h-4" /> },
    { id: 2, name: 'Literature Review', icon: <FileText className="w-4 h-4" /> },
    { id: 3, name: 'Methodology', icon: <FileText className="w-4 h-4" /> },
    { id: 4, name: 'Results', icon: <FileText className="w-4 h-4" /> },
  ];

  useEffect(() => {
    const s = io(SOCKET_URL);
    setSocket(s);
    return () => s.disconnect();
  }, []);

  const handleLogDocument = () => {
    const commitMessage = prompt('Enter commit message:');
    if (commitMessage && socket) {
      toast.success('Document logged successfully!');
    }
  };

  const handleMergeAndExport = () => {
    toast.info('Preparing PDF export...');
    // Merge logic will be handled by existing function
  };

  const totalWords = Object.values(wordCounts).reduce((sum, count) => sum + count, 0);

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Top Bar */}
      <div className="flex z-50 justify-between items-center px-4 h-16 bg-white border-b border-slate-200">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <Link to="/project">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back
            </Button>
          </Link>
          <div className="w-px h-6 bg-slate-200" />
          {isEditingName ? (
            <Input
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              onBlur={() => setIsEditingName(false)}
              onKeyDown={(e) => e.key === 'Enter' && setIsEditingName(false)}
              className="w-48 h-8"
              autoFocus
            />
          ) : (
            <button
              onClick={() => setIsEditingName(true)}
              className="text-lg font-semibold transition-colors text-slate-900 hover:text-primary"
            >
              {projectName}
            </button>
          )}
          <Badge variant="success" className="text-xs">
            <div className="mr-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Saved
          </Badge>
        </div>

        {/* Center Section */}
        <div className="flex items-center space-x-4">
          <div className="text-sm text-slate-600">
            <span className="font-medium">{segments[activeSegment - 1]?.name}</span>
          </div>
          <Badge variant="secondary">{totalWords} words</Badge>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-2">
          <div className="flex -space-x-2">
            <Avatar className="w-8 h-8 border-2 border-white">
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </div>
          <Button variant="ghost" size="sm">
            <Users className="mr-2 w-4 h-4" />
            Share
          </Button>
          <Button variant="ghost" size="icon">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex overflow-hidden flex-1">
        {/* Left Sidebar - Document Structure */}
        <div
          className={`${
            leftSidebarOpen ? 'w-72' : 'w-0'
          } transition-all duration-300 bg-slate-50 border-r border-slate-200 overflow-hidden`}
        >
          <div className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-slate-900">Document Structure</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLeftSidebarOpen(false)}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-1">
              {segments.map((segment) => (
                <button
                  key={segment.id}
                  onClick={() => setActiveSegment(segment.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeSegment === segment.id
                      ? 'bg-primary text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {segment.icon}
                  <span className="flex-1 text-sm font-medium text-left">
                    {segment.name}
                  </span>
                  <span className="text-xs opacity-75">
                    {wordCounts[segment.id] || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center - Editor */}
        <div className="flex overflow-hidden flex-col flex-1">
          {!leftSidebarOpen && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-2 top-20 z-10"
              onClick={() => setLeftSidebarOpen(true)}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}

          <div className="overflow-y-auto flex-1 p-8 bg-slate-100">
            <div className="p-12 mx-auto max-w-4xl bg-white rounded-lg shadow-lg">
              {/* Segment Editor Component will be rendered here */}
              <SegmentEditor
                documentId={`${documentId}:${activeSegment}`}
                socket={socket}
                onWordCountChange={(count) =>
                  setWordCounts((prev) => ({ ...prev, [activeSegment]: count }))
                }
              />
            </div>
          </div>

          {/* Bottom Status Bar */}
          <div className="flex justify-between items-center px-4 h-10 text-xs bg-white border-t border-slate-200 text-slate-600">
            <div>
              Characters: {wordCounts[activeSegment] * 6 || 0} | Words:{' '}
              {wordCounts[activeSegment] || 0} | Paragraphs: 0
            </div>
            <div>Segment {activeSegment} of {segments.length}</div>
            <div className="flex items-center space-x-2">
              <button className="hover:text-primary">-</button>
              <span>100%</span>
              <button className="hover:text-primary">+</button>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Metadata/History */}
        <div
          className={`${
            rightSidebarOpen ? 'w-80' : 'w-0'
          } transition-all duration-300 bg-white border-l border-slate-200 overflow-hidden`}
        >
          <div className="p-4">
            <div className="flex justify-between items-center mb-4">
              <div className="flex space-x-1">
                <button
                  onClick={() => setActiveRightTab('metadata')}
                  className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                    activeRightTab === 'metadata'
                      ? 'bg-primary text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Metadata
                </button>
                <button
                  onClick={() => setActiveRightTab('history')}
                  className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                    activeRightTab === 'history'
                      ? 'bg-primary text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  History
                </button>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setRightSidebarOpen(false)}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {activeRightTab === 'metadata' && (
              <div className="space-y-4">
                <div>
                  <Label className="text-xs text-slate-600">Section Title</Label>
                  <Input
                    value={segments[activeSegment - 1]?.name}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-xs text-slate-600">Target Word Count</Label>
                  <Input type="number" placeholder="1000" className="mt-1" />
                </div>
                <div>
                  <Label className="text-xs text-slate-600">Keywords</Label>
                  <Input placeholder="Add keywords..." className="mt-1" />
                </div>
                <div>
                  <Label className="text-xs text-slate-600">Notes</Label>
                  <textarea
                    placeholder="Private notes about this section..."
                    className="w-full mt-1 min-h-[100px] rounded-lg border border-slate-300 p-2 text-sm"
                  />
                </div>
              </div>
            )}

            {activeRightTab === 'history' && (
              <div className="space-y-3">
                <p className="text-sm text-slate-600">Recent commits will appear here</p>
                <Link to={`/logbook/${documentId}`}>
                  <Button variant="outline" size="sm" className="w-full">
                    View Full History
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {!rightSidebarOpen && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-20 z-10"
            onClick={() => setRightSidebarOpen(true)}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Floating Action Buttons */}
      <div className="flex fixed right-6 bottom-6 flex-col space-y-3">
        <Button
          size="lg"
          className="w-14 h-14 rounded-full shadow-lg"
          onClick={handleLogDocument}
          title="Log Document"
        >
          <GitCommit className="w-5 h-5" />
        </Button>
        <Button
          size="lg"
          variant="secondary"
          className="w-12 h-12 rounded-full shadow-lg"
          onClick={handleMergeAndExport}
          title="Export PDF"
        >
          <Download className="w-4 h-4" />
        </Button>
        <Link to={`/logbook/${documentId.split(':')[0]}`}>
          <Button
            size="lg"
            variant="outline"
            className="w-12 h-12 rounded-full shadow-lg"
            title="View History"
          >
            <History className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      <ToastContainer position="top-center" autoClose={2000} theme="light" />
    </div>
  );
};

// Segment Editor Component
const SegmentEditor = ({ documentId, socket, onWordCountChange }) => {
  const [quill, setQuill] = useState(null);

  const wrapperRefCallback = useCallback((wrapper) => {
    if (wrapper == null) return;
    wrapper.innerHTML = '';
    const editor = document.createElement('div');
    wrapper.append(editor);
    const q = new Quill(editor, {
      theme: 'snow',
      modules: { toolbar: TOOLBAR_OPTIONS },
    });
    q.disable();
    q.setText('Loading...');
    setQuill(q);
  }, []);

  useEffect(() => {
    if (!socket || !quill) return;

    socket.once('load-document', (document) => {
      quill.setContents(document);
      quill.enable();
      
      // Update word count
      const text = quill.getText();
      const count = getWordCount(text);
      onWordCountChange(count);
    });

    socket.emit('get-document', documentId);
  }, [socket, quill, documentId]);

  useEffect(() => {
    if (!socket || !quill) return;

    const interval = setInterval(() => {
      socket.emit('save-document', quill.getContents());
    }, SAVE_INTERVAL);

    return () => clearInterval(interval);
  }, [socket, quill]);

  useEffect(() => {
    if (!socket || !quill) return;

    const handler = (delta) => {
      quill.updateContents(delta);
      const text = quill.getText();
      const count = getWordCount(text);
      onWordCountChange(count);
    };
    socket.on('receive-changes', handler);

    return () => socket.off('receive-changes', handler);
  }, [socket, quill]);

  useEffect(() => {
    if (!socket || !quill) return;

    const handler = (delta, oldDelta, source) => {
      if (source !== 'user') return;
      socket.emit('send-changes', delta);
      
      // Update word count
      const text = quill.getText();
      const count = getWordCount(text);
      onWordCountChange(count);
    };
    quill.on('text-change', handler);

    return () => quill.off('text-change', handler);
  }, [socket, quill]);

  return <div className="container" ref={wrapperRefCallback}></div>;
};

export default TextEditor;
