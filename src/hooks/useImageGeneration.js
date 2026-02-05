/**
 * Hook to manage complete image generation workflow
 */

import { useCallback } from 'react';
import { useAppStore } from '../store/appStore.js';
import { createImageTask, ImageGenerationError } from '../api/imageClient.js';
import { buildImagePrompt, getVocabularyForDisplay } from '../utils/promptBuilder.js';
import { usePolling } from './usePolling.js';
import { GENERATION_STATUS } from '../store/constants.js';

export function useImageGeneration() {
  const {
    imageApiKey,
    theme,
    title,
    startGeneration,
    setGeneratingPrompt,
    setTaskCreated,
    setPollingAttempts,
    setSuccess,
    setError,
    resetGeneration
  } = useAppStore();

  const { startPolling, stopPolling } = usePolling();

  /**
   * Main generation workflow
   */
  const generate = useCallback(async () => {
    // Validate inputs
    if (!theme.trim() || !title.trim()) {
      setError('请填写主题和标题');
      return;
    }

    // Validate API key
    if (!imageApiKey.trim()) {
      setError('请配置Nano Banana Pro API Key');
      return;
    }

    resetGeneration();
    startGeneration();

    try {
      // Step 1: Build prompt and vocabulary using predefined database
      const prompt = buildImagePrompt(theme, title);
      const vocabulary = getVocabularyForDisplay(theme);

      setGeneratingPrompt(prompt, vocabulary);

      // Step 2: Create image generation task
      const { taskId: newTaskId } = await createImageTask(
        imageApiKey,
        prompt,
        {
          aspectRatio: '3:4',  // A4 portrait
          resolution: '2K'
        }
      );

      setTaskCreated(newTaskId);

      // Step 3: Poll for completion
      startPolling(
        imageApiKey,
        newTaskId,
        (imageUrl) => {
          setSuccess(imageUrl);
        },
        (errorMsg) => {
          setError(errorMsg);
        },
        (attempts) => {
          setPollingAttempts(attempts);
        }
      );

    } catch (error) {
      console.error('Generation failed:', error);

      if (error instanceof ImageGenerationError) {
        handleImageError(error);
      } else {
        setError(`生成失败: ${error.message}`);
      }
    }
  }, [
    theme,
    title,
    imageApiKey,
    resetGeneration,
    startGeneration,
    setGeneratingPrompt,
    setTaskCreated,
    setPollingAttempts,
    setSuccess,
    setError,
    startPolling
  ]);

  /**
   * Handle Image API errors
   */
  const handleImageError = useCallback((error) => {
    let message = '图片生成失败';

    switch (error.statusCode) {
      case 401:
        message = 'Nano Banana Pro API Key 无效';
        break;
      case 402:
        message = '账户余额不足';
        break;
      case 429:
        message = '请求过于频繁，请稍后重试';
        break;
      case 500:
        message = '图片生成服务暂时不可用';
        break;
      default:
        message = error.message;
    }

    setError(message);
  }, [setError]);

  /**
   * Cancel current generation
   */
  const cancel = useCallback(() => {
    stopPolling();
    resetGeneration();
  }, [stopPolling, resetGeneration]);

  const { generationStatus } = useAppStore();
  const isGenerating = generationStatus !== GENERATION_STATUS.IDLE &&
                        generationStatus !== GENERATION_STATUS.SUCCESS &&
                        generationStatus !== GENERATION_STATUS.ERROR;

  return {
    generate,
    cancel,
    isGenerating,
    status: generationStatus
  };
}
