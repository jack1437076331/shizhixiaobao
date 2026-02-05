/**
 * Loading Spinner component
 */

import { STATUS_MESSAGES } from '../store/constants.js';

export function LoadingSpinner({ status, pollingAttempts }) {
  const getMessage = () => {
    return STATUS_MESSAGES[status] || '处理中...';
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-8 mb-6 text-center">
      <div className="flex flex-col items-center justify-center">
        {/* Animated spinner */}
        <div className="relative">
          <div className="w-16 h-16 border-4 border-amber-200 border-t-amber-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">🎨</span>
          </div>
        </div>

        {/* Status message */}
        <p className="mt-4 text-lg text-gray-700">
          {getMessage()}
        </p>

        {/* Polling progress */}
        {pollingAttempts > 0 && (
          <div className="mt-4">
            <p className="text-sm text-gray-500">
              已等待 {pollingAttempts * 3} 秒...
            </p>
            <div className="mt-2 w-48 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-400 transition-all duration-300"
                style={{ width: `${Math.min(pollingAttempts / 60 * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Subtle animation dots */}
        <div className="mt-4 flex gap-1">
          <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
          <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
          <span className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
        </div>
      </div>
    </div>
  );
}
