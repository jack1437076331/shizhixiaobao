/**
 * Error Message component
 */

export function ErrorMessage({ error, onRetry, onCancel }) {
  return (
    <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
      <div className="flex items-start gap-4">
        <div className="text-3xl flex-shrink-0">⚠️</div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-red-800 mb-2">
            生成失败
          </h3>
          <p className="text-red-700">{error}</p>
          <div className="flex gap-3 mt-4">
            <button
              onClick={onRetry}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              重试
            </button>
            <button
              onClick={onCancel}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              取消
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
