export interface IApiResponse<T> {
  status: number;
  message: string;
  data: T | null;
  errors: string[];
  metadata?: {
    timestamp: string;
    path: string;
    environment?: string;
  };
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
