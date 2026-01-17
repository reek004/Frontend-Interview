import { useState } from 'react';
import { useCreateBlog } from '@/hooks/useCreateBlog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Loader2, CheckCircle2 } from 'lucide-react';

interface BlogFormProps {
  onSuccess?: () => void;
}

export function BlogForm({ onSuccess }: BlogFormProps) {
  const [title, setTitle] = useState('');
  const [categories, setCategories] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [content, setContent] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const { mutate: createBlog, isPending } = useCreateBlog();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const categoryArray = categories
      .split(',')
      .map((cat) => cat.trim().toUpperCase())
      .filter((cat) => cat.length > 0);

    createBlog(
      {
        title,
        category: categoryArray,
        description,
        coverImage,
        content,
      },
      {
        onSuccess: () => {
          // Clear form
          setTitle('');
          setCategories('');
          setDescription('');
          setCoverImage('');
          setContent('');
          
          // Show success message
          setShowSuccess(true);
          setTimeout(() => {
            setShowSuccess(false);
            onSuccess?.();
          }, 1500);
        },
      }
    );
  };

  if (showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-4">
        <CheckCircle2 className="h-16 w-16 text-green-500" />
        <h3 className="text-xl font-semibold">Blog created successfully!</h3>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="title">
          Title <span className="text-destructive">*</span>
        </Label>
        <Input
          id="title"
          placeholder="Enter blog title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="categories">
          Categories <span className="text-destructive">*</span>
        </Label>
        <Input
          id="categories"
          placeholder="e.g., TECH, FINANCE (comma-separated)"
          value={categories}
          onChange={(e) => setCategories(e.target.value)}
          required
        />
        <p className="text-xs text-muted-foreground">
          Enter categories separated by commas
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">
          Description <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="description"
          placeholder="Brief description of your blog"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="coverImage">
          Cover Image URL <span className="text-destructive">*</span>
        </Label>
        <Input
          id="coverImage"
          type="url"
          placeholder="https://example.com/image.jpg"
          value={coverImage}
          onChange={(e) => setCoverImage(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">
          Content <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="content"
          placeholder="Write your blog content here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
          required
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="submit"
          disabled={isPending}
          className="min-w-[120px]"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating...
            </>
          ) : (
            'Create Blog'
          )}
        </Button>
      </div>
    </form>
  );
}
