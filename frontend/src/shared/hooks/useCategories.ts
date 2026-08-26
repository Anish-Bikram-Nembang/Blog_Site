import { useQuery } from "@tanstack/react-query"
import config from "../config"
export default function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: getCategories
  })
}
async function getCategories() {
  const response = await fetch(`${config.backendUrl}/categories`, {
    method: 'GET',
  });
  const data = await response.json();
  return data;
}
