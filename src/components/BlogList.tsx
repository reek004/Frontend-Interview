import { useBlogs } from '@/hooks/useBlogs';
import { BlogCard } from './BlogCard';
import { Skeleton } from './ui/skeleton';
import { AlertCircle } from 'lucide-react';

interface BlogListProps {
  selectedBlogId: string | null;
  onSelectBlog: (id: string) => void;
}

function BlogCardSkeleton() {
  return (
    <div className="border rounded-xl p-6 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-16" />
        </div>
        <Skeleton className="h-4 w-20" />
      </div>
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  );
}

export function BlogList({ selectedBlogId, onSelectBlog }: BlogListProps) {
  const { data: blogs, isLoading, error } = useBlogs();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <BlogCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center space-y-3">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <h3 className="font-semibold text-lg">Failed to load blogs</h3>
        <p className="text-sm text-muted-foreground max-w-md">
          {error instanceof Error ? error.message : 'An error occurred while fetching blogs'}
        </p>
      </div>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center space-y-3">
        <h3 className="font-semibold text-lg">No blogs found</h3>
        <p className="text-sm text-muted-foreground">
          Start by creating your first blog post!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          isSelected={selectedBlogId === blog.id}
          onClick={() => onSelectBlog(blog.id)}
        />
      ))}
    </div>
  );
}
