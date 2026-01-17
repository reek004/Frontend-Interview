import { useState } from 'react';
import { Header } from './components/Header';
import { BlogList } from './components/BlogList';
import { BlogDetail } from './components/BlogDetail';
import './App.css';

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-8rem)]">
          {/* Left Panel - Blog List */}
          <div className="overflow-y-auto pr-2 scrollbar-thin">
            <BlogList
              selectedBlogId={selectedBlogId}
              onSelectBlog={setSelectedBlogId}
            />
          </div>

          {/* Right Panel - Blog Detail */}
          <div className="overflow-y-auto pr-2 scrollbar-thin pl-6 hidden lg:block">
            <BlogDetail blogId={selectedBlogId} />
          </div>

          {/* Mobile Blog Detail - Shows as modal/overlay */}
          {selectedBlogId && (
            <div className="lg:hidden fixed inset-0 bg-background z-50 overflow-y-auto">
              <div className="container mx-auto p-4">
                <button
                  onClick={() => setSelectedBlogId(null)}
                  className="mb-4 text-sm text-muted-foreground hover:text-foreground"
                >
                  ← Back to list
                </button>
                <BlogDetail blogId={selectedBlogId} />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

