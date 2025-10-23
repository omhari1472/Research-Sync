import { ArrowLeft, Clock, Eye, FileText, GitCommit, RotateCcw } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { formatRelativeTime } from '../../lib/utils';
import { Layout } from '../layout/Layout';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { getLogbookDetails } from './logbookApi';

export default function Logbook() {
  const { documentId } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedCommit, setExpandedCommit] = useState(null);

  useEffect(() => {
    async function showLogDetails() {
      try {
        setLoading(true);
        const response = await getLogbookDetails(documentId || '1:1');
        const info = await response.data.data;
        setData(info || []);
      } catch (error) {
        console.error('Error fetching logbook:', error);
      } finally {
        setLoading(false);
      }
    }
    showLogDetails();
  }, [documentId]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/project">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Projects
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Version History</h1>
          <p className="text-lg text-slate-600">
            Track all changes and commits for document: <span className="font-mono text-primary">{documentId}</span>
          </p>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="flex space-x-4">
                    <div className="h-10 w-10 bg-slate-200 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-slate-200 rounded w-3/4" />
                      <div className="h-3 bg-slate-200 rounded w-1/2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : data.length > 0 ? (
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200" />

            <div className="space-y-6">
              {data.map((commit, index) => (
                <div key={index} className="relative pl-16">
                  {/* Timeline Dot */}
                  <div className="absolute left-6 top-6 w-4 h-4 bg-primary rounded-full border-4 border-white shadow" />

                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-slate-900">
                              {commit.data?.promptMssg || 'Untitled Commit'}
                            </p>
                            <div className="flex items-center space-x-2 text-sm text-slate-600">
                              <Clock className="h-3 w-3" />
                              <span>{formatRelativeTime(commit.timestamp)}</span>
                              <span>•</span>
                              <Badge variant="secondary" className="text-xs">
                                {commit.document_id}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              setExpandedCommit(expandedCommit === index ? null : index)
                            }
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            {expandedCommit === index ? 'Hide' : 'View'}
                          </Button>
                          <Button size="sm" variant="ghost">
                            <RotateCcw className="h-3 w-3 mr-1" />
                            Restore
                          </Button>
                        </div>
                      </div>

                      {/* Commit Preview */}
                      {expandedCommit === index && (
                        <div className="mt-4 pt-4 border-t border-slate-200">
                          <div className="bg-slate-50 rounded-lg p-4 max-h-64 overflow-y-auto custom-scrollbar">
                            <p className="text-sm text-slate-700 whitespace-pre-wrap">
                              {commit.data?.data?.ops && commit.data.data.ops.length > 0
                                ? commit.data.data.ops.map((op) => op.insert).join('')
                                : 'No content available'}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Commit Stats */}
                      <div className="mt-4 flex items-center space-x-4 text-xs text-slate-600">
                        <div className="flex items-center">
                          <GitCommit className="h-3 w-3 mr-1" />
                          <span>Commit #{data.length - index}</span>
                        </div>
                        <div className="flex items-center">
                          <FileText className="h-3 w-3 mr-1" />
                          <span>
                            {commit.data?.data?.ops
                              ? commit.data.data.ops.reduce((acc, op) => acc + (op.insert?.length || 0), 0)
                              : 0}{' '}
                            characters
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <GitCommit className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No commits yet</h3>
              <p className="text-slate-600 mb-4">
                Start making commits to track your document history
              </p>
              <Link to={`/text/documents/${documentId}`}>
                <Button>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Editor
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
