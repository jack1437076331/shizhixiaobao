/**
 * Nano Banana Pro API Client
 */

import axios from 'axios';

const IMAGE_API_BASE_URL = 'https://api.kie.ai/api/v1/jobs';

/**
 * Create a new image generation task
 * @param {string} apiKey - Nano Banana Pro API key
 * @param {string} prompt - Detailed image generation prompt
 * @param {Object} options - Generation options
 * @returns {Promise<{taskId: string}>}
 */
export async function createImageTask(apiKey, prompt, options = {}) {
  const {
    aspectRatio = '3:4',  // A4 portrait
    resolution = '2K',    // 2K for good quality
    outputFormat = 'png'
  } = options;

  try {
    const response = await axios.post(
      `${IMAGE_API_BASE_URL}/createTask`,
      {
        model: 'nano-banana-pro',
        input: {
          prompt: prompt,
          image_input: [],
          aspect_ratio: aspectRatio,
          resolution: resolution,
          output_format: outputFormat
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000,
        validateStatus: (status) => status < 500
      }
    );

    if (response.status !== 200) {
      throw new ImageGenerationError(
        `Failed to create task: ${response.data?.msg || 'Unknown error'}`,
        response.status
      );
    }

    return { taskId: response.data.data.taskId };

  } catch (error) {
    if (error instanceof ImageGenerationError) {
      throw error;
    }
    throw new ImageGenerationError(
      `Failed to create image task: ${error.message}`,
      error.response?.status || 500
    );
  }
}

/**
 * Query task status and results
 * @param {string} apiKey - Nano Banana Pro API key
 * @param {string} taskId - Task ID to query
 * @returns {Promise<TaskStatus>}
 */
export async function queryTaskStatus(apiKey, taskId) {
  try {
    const response = await axios.get(
      `${IMAGE_API_BASE_URL}/recordInfo`,
      {
        params: { taskId },
        headers: {
          'Authorization': `Bearer ${apiKey}`
        },
        timeout: 15000,
        validateStatus: (status) => status < 500
      }
    );

    if (response.status !== 200) {
      throw new ImageGenerationError(
        `Failed to query task: ${response.data?.msg || 'Unknown error'}`,
        response.status
      );
    }

    const { data } = response.data;

    // Parse resultJson if task is successful
    let resultUrls = [];
    if (data.state === 'success' && data.resultJson) {
      const parsedResult = JSON.parse(data.resultJson);
      resultUrls = parsedResult.resultUrls || [];
    }

    return {
      taskId: data.taskId,
      state: data.state, // 'waiting' | 'success' | 'fail'
      resultUrls: resultUrls,
      failCode: data.failCode,
      failMsg: data.failMsg,
      costTime: data.costTime,
      completeTime: data.completeTime,
      createTime: data.createTime
    };

  } catch (error) {
    if (error instanceof ImageGenerationError) {
      throw error;
    }
    throw new ImageGenerationError(
      `Failed to query task status: ${error.message}`,
      error.response?.status || 500
    );
  }
}

/**
 * Custom error class for Image API errors
 */
export class ImageGenerationError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = 'ImageGenerationError';
    this.statusCode = statusCode;
  }
}
