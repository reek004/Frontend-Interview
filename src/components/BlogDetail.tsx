import { useBlog } from '@/hooks/useBlog';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { AlertCircle, FileText } from 'lucide-react';

interface BlogDetailProps {
  blogId: string | null;
}

function BlogDetailSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-72 w-full rounded-2xl border-[3px] border-black" />
      <div className="space-y-4">
        <Skeleton className="h-10 w-3/4" />
        <div className="flex items-center gap-4">
          <Skeleton className="h-8 w-24 rounded-xl" />
          <Skeleton className="h-8 w-24 rounded-xl" />
          <Skeleton className="h-6 w-32" />
        </div>
        <Skeleton className="h-24 w-full" />
        <div className="space-y-2">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
        </div>
      </div>
    </div>
  );
}

export function BlogDetail({ blogId }: BlogDetailProps) {
  const { data: blog, isLoading, error } = useBlog(blogId);

  if (!blogId) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-4 p-8">
        <FileText className="h-16 w-16 text-primary/40" strokeWidth={2} />
        <div>
          <h3 className="font-bold text-lg text-foreground/70 mb-2">
            Select a blog to view
          </h3>
          <p className="text-sm text-foreground/50">
            Choose a blog from the list to see its details
          </p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <BlogDetailSkeleton />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-4 p-8">
        <div className="bg-destructive/10 p-6 rounded-2xl border-[2px] border-destructive/30">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-3" strokeWidth={2} />
          <h3 className="font-bold text-lg mb-2">Failed to load blog</h3>
          <p className="text-sm text-foreground/70 max-w-md">
            {error instanceof Error ? error.message : 'An error occurred while fetching the blog'}
          </p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return null;
  }

  const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* Cover Image */}
      {blog.coverImage && (
        <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-72 object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
        </div>
      )}

      {/* Blog Header */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold leading-tight">{blog.title}</h1>
        
        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-2">
          {blog.category.map((cat) => (
            <Badge key={cat} variant="accent">
              {cat}
            </Badge>
          ))}
          <span className="text-sm text-muted-foreground">•</span>
          <span className="text-sm text-muted-foreground">
            {formattedDate}
          </span>
        </div>

        {/* Description */}
        <div className="bg-primary/5 p-5 rounded-lg border-l-4 border-primary">
          <p className="text-base text-foreground/90 leading-relaxed">
            {blog.description}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200" />

      {/* Content */}
      <div className="prose prose-lg max-w-none">
        <div className="text-base leading-relaxed whitespace-pre-wrap text-foreground/90">
          {blog.content}
        </div>
      </div>
    </div>
  );
}
