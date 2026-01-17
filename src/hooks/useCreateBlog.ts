import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBlog } from '@/api/blogs';
import type { CreateBlogInput } from '@/types/blog';

export function useCreateBlog() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (blog: CreateBlogInput) => createBlog(blog),
    onSuccess: () => {
      // Invalidate blogs query to refetch the list
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
}
