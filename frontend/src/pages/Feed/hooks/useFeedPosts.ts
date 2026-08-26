import { useQuery } from "@tanstack/react-query";
import config from "../../../shared/config";

interface GetFeedOptions {
  search: string;
  limit: number;
  page: number;
  categoryId?: string;
}
export default function useFeedPosts(options: GetFeedOptions) {
  return useQuery({
    queryKey: ['feed', options],
    queryFn: () => getFeedPosts(options)
  })
}
async function getFeedPosts(options: GetFeedOptions) {
  const params = new URLSearchParams(Object.entries(options));
  const query = params.toString();
  const result = await fetch(`${config.backendUrl}/posts${query ? '?' + params.toString() : ''}`, {
    method: 'GET'
  })
  const data = await result.json();
  return data;
}
