/**
 * Application constants
 */

export const POLLING_INTERVAL = 3000; // 3 seconds
export const MAX_POLLING_ATTEMPTS = 60; // 3 minutes total

export const GENERATION_STATUS = {
  IDLE: 'idle',
  GENERATING_PROMPT: 'generating-prompt',
  CREATING_TASK: 'creating-task',
  POLLING: 'polling',
  SUCCESS: 'success',
  ERROR: 'error'
};

export const STATUS_MESSAGES = {
  [GENERATION_STATUS.IDLE]: '准备就绪',
  [GENERATION_STATUS.GENERATING_PROMPT]: '正在生成提示词...',
  [GENERATION_STATUS.CREATING_TASK]: '正在创建图片生成任务...',
  [GENERATION_STATUS.POLLING]: '正在生成识字小报，请稍候...',
  [GENERATION_STATUS.SUCCESS]: '生成完成！',
  [GENERATION_STATUS.ERROR]: '生成失败'
};
