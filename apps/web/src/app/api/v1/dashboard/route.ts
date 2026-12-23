import { mockResponse, summary } from "@/mocks/studio";
export function GET() {
  return mockResponse(summary);
}
