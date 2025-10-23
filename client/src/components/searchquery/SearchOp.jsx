import { BookOpen, ExternalLink, Loader2, Search, User } from 'lucide-react';
import React, { useState } from 'react';
import { Layout } from '../layout/Layout';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { getSearchQuery } from './searchApi';

export default function SearchOp() {
  const [key, setKey] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchSubmit = async (e) => {
    e.preventDefault();
    if (!key.trim()) return;

    setLoading(true);
    try {
      const response = await getSearchQuery(key);
      const info = await response.data.data.organic_results;
      setData(info);
    } catch (error) {
      console.error('Error fetching search results:', error);
    } finally {
      setLoading(false);
    }
  };

  const truncateTitle = (title, wordsLimit) => {
    const words = title.split(' ');
    return words.length > wordsLimit ? words.slice(0, wordsLimit).join(' ') + '...' : title;
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Bibliographic Search
          </h1>
          <p className="text-lg text-slate-600">
            Search Google Scholar for academic papers and research articles
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto mb-12">
          <form onSubmit={searchSubmit}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                type="text"
                placeholder="Search for papers, authors, topics..."
                value={key}
                onChange={(e) => setKey(e.target.value)}
                className="pl-12 pr-32 h-14 text-lg"
              />
              <Button
                type="submit"
                size="lg"
                className="absolute right-2 top-1/2 transform -translate-y-1/2"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="mr-2 h-4 w-4" />
                    Search
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="max-w-4xl mx-auto space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="h-6 bg-slate-200 rounded w-3/4" />
                    <div className="h-4 bg-slate-200 rounded w-full" />
                    <div className="h-4 bg-slate-200 rounded w-5/6" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Results */}
        {!loading && data && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-slate-600">
                Found <span className="font-semibold">{data.length}</span> results
              </p>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  Sort
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              {data.map((result, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2 text-primary hover:underline">
                          <a
                            href={result.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start"
                          >
                            {truncateTitle(result.title, 15)}
                            <ExternalLink className="h-4 w-4 ml-2 flex-shrink-0 mt-1" />
                          </a>
                        </CardTitle>
                        {result.publication_info && (
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <Badge variant="secondary" className="text-xs">
                              <BookOpen className="h-3 w-3 mr-1" />
                              {result.publication_info.summary?.split(',')[0] || 'Journal'}
                            </Badge>
                            {result.inline_links?.cited_by && (
                              <Badge variant="outline" className="text-xs">
                                Cited by {result.inline_links.cited_by.total}
                              </Badge>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-slate-700 mb-4">
                      {result.snippet}
                    </CardDescription>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-slate-600">
                        {result.publication_info?.authors && (
                          <div className="flex items-center">
                            <User className="h-3 w-3 mr-1" />
                            <span>{result.publication_info.authors[0]?.name}</span>
                            {result.publication_info.authors.length > 1 && (
                              <span className="ml-1">et al.</span>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          Cite
                        </Button>
                        <a
                          href={result.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button size="sm">
                            Read More
                            <ExternalLink className="ml-2 h-3 w-3" />
                          </Button>
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !data && (
          <div className="max-w-2xl mx-auto text-center py-12">
            <Search className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Start Your Search
            </h3>
            <p className="text-slate-600 mb-6">
              Enter keywords, topics, or author names to find relevant academic papers
            </p>
            <div className="bg-slate-50 rounded-lg p-6 text-left">
              <h4 className="font-semibold text-slate-900 mb-3">Search Tips:</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>• Use specific keywords for better results</li>
                <li>• Include author names to find their publications</li>
                <li>• Add year ranges to filter by publication date</li>
                <li>• Use quotes for exact phrase matching</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
