import { useQuery } from '@tanstack/react-query';
import { fetchBlogById } from '@/api/blogs';

export function useBlog(id: string | null) {
  return useQuery({
    queryKey: ['blog', id],
    queryFn: () => fetchBlogById(id!),
    enabled: !!id, // Only fetch when id is available
  });
}
