import { AxiosError } from 'axios';

export interface AppError {
  message: string;
  statusCode?: number;
  isNetworkError: boolean;
}

export const handleApiError = (error: unknown): AppError => {
  if (error instanceof AxiosError) {
    if (!error.response) {
      // Network/connectivity error
      return {
        message: 'No internet connection. Showing cached data.',
        isNetworkError: true,
      };
    }

    const status = error.response.status;
    
    if (status === 401) {
      return {
        message: 'Session expired. Please login again.',
        statusCode: 401,
        isNetworkError: false,
      };
    }

    if (status === 404) {
      return {
        message: 'Farm data not found. Please re-register your farm.',
        statusCode: 404,
        isNetworkError: false,
      };
    }

    if (status === 503 || status === 500) {
      return {
        message: 'Server error. Please try again later.',
        statusCode: status,
        isNetworkError: false,
      };
    }

    return {
      message: error.response.data?.message || 'An unexpected error occurred.',
      statusCode: status,
      isNetworkError: false,
    };
  }

  return {
    message: 'An unexpected error occurred.',
    isNetworkError: false,
  };
};
