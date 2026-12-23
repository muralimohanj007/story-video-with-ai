import { mockResponse, samples } from "@/mocks/studio";
export function GET() {
  return mockResponse({ items: samples(), hasMore: false });
}
