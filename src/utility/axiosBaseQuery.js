// src/api/axiosBaseQuery.js
import CustomAxios from './customAxios';

/**
 * Custom baseQuery that uses a pre-configured Axios instance.
 * @param {object} baseQueryArgs - Contains properties like 'url', 'method', 'data', etc.
 * @returns {object} - Returns { data: ... } on success or { error: ... } on failure.
 */
const axiosBaseQuery =
  () =>
  async ({ url, method, data, params }) => {
    try {
      // Call the configured Axios instance
      const result = await CustomAxios({
        url,
        method,
        data,
        params,
      });

      // Successful response format for RTK Query
      return { data: result.data.result }; 

    } catch (axiosError) {
      const err = axiosError;

      // Error response format for RTK Query
      return {
        error: {
          status: err.response?.status, // e.g., 404, 500
          data: err.response?.data || err.message, // The error body or message
        },
      };
    }
  };

export default axiosBaseQuery;