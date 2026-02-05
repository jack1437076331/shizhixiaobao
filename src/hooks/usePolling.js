/**
 * Hook for polling task status
 */

import { useCallback, useRef } from 'react';
import { queryTaskStatus } from '../api/imageClient.js';
import { POLLING_INTERVAL, MAX_POLLING_ATTEMPTS } from '../store/constants.js';

/**
 * Hook to poll task status until completion
 * @param {string} apiKey - Nano Banana Pro API key
 * @param {Function} onSuccess - Callback when task succeeds
 * @param {Function} onError - Callback when task fails or errors
 * @param {Function} onUpdateAttempts - Callback to update polling attempts
 */
export function usePolling() {
  const pollingIntervalRef = useRef(null);

  const startPolling = useCallback(async (apiKey, taskId, onSuccess, onError, onUpdateAttempts) => {
    let attempts = 0;

    const poll = async () => {
      try {
        const status = await queryTaskStatus(apiKey, taskId);
        attempts++;
        onUpdateAttempts(attempts);

        if (status.state === 'success') {
          if (status.resultUrls && status.resultUrls.length > 0) {
            onSuccess(status.resultUrls[0]);
          } else {
            onError('任务已完成但未返回图片');
          }
          return;
        }

        if (status.state === 'fail') {
          onError(`图片生成失败: ${status.failMsg || '未知错误'}`);
          return;
        }

        if (attempts >= MAX_POLLING_ATTEMPTS) {
          onError('生成超时，请稍后重试');
          return;
        }

        // Continue polling
        pollingIntervalRef.current = setTimeout(poll, POLLING_INTERVAL);

      } catch (error) {
        console.error('Polling error:', error);
        onError(`查询任务状态失败: ${error.message}`);
      }
    };

    poll();
  }, []);

  const stopPolling = useCallback(() => {
    if (pollingIntervalRef.current) {
      clearTimeout(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  }, []);

  return {
    startPolling,
    stopPolling
  };
}
