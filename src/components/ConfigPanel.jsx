/**
 * Config Panel - API Key configuration
 */

import { useApiKey } from '../hooks/useApiKey.js';

export function ConfigPanel() {
  const {
    imageApiKey,
    setImageApiKey,
    isConfigured
  } = useApiKey();

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">🔧 API 配置</h2>
        <div className={`text-xs px-3 py-1 rounded-full ${isConfigured() ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
          {isConfigured() ? '✅ 已配置' : '⚠️ 请配置 API Key'}
        </div>
      </div>

      {/* Nano Banana Pro API Key */}
      <div className="mb-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Nano Banana Pro API Key
        </label>
        <input
          type="password"
          value={imageApiKey}
          onChange={(e) => setImageApiKey(e.target.value)}
          placeholder="your-image-api-key"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        />
        <p className="text-xs text-gray-500 mt-1">
          获取 API Key: <a href="https://kie.ai/api-key" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">https://kie.ai/api-key</a>
        </p>
      </div>

      <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-xs text-yellow-800">
          ⚠️ API Key 仅存储在您的浏览器本地，不会上传到任何服务器
        </p>
      </div>
    </div>
  );
}
