import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Blog } from '@/types/blog';
import { cn } from '@/lib/utils';

interface BlogCardProps {
  blog: Blog;
  isSelected: boolean;
  onClick: () => void;
}

export function BlogCard({ blog, isSelected, onClick }: BlogCardProps) {
  const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Card
      className={cn(
        'cursor-pointer transition-all',
        isSelected 
          ? 'border-primary border-2 shadow-md' 
          : 'hover:shadow-lg'
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-3 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {blog.category.map((cat) => (
              <Badge key={cat} variant="secondary" className="text-xs">
                {cat}
              </Badge>
            ))}
          </div>
          <span className="text-xs font-medium text-muted-foreground whitespace-nowrap flex-shrink-0">
            {formattedDate}
          </span>
        </div>
        <h3 className="font-semibold text-lg leading-tight break-words">
          {blog.title}
        </h3>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground leading-relaxed break-words">
          {blog.description}
        </p>
      </CardContent>
    </Card>
  );
}
