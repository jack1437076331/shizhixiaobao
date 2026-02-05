/**
 * Input Form - Theme and title input
 */

import { useAppStore } from '../store/appStore.js';

export function InputForm() {
  const { theme, title, setTheme, setTitle } = useAppStore();

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">📝 输入信息</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          主题 / 场景 *
        </label>
        <input
          type="text"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          placeholder="例如：超市、医院、公园、动物园..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
        <p className="text-xs text-gray-500 mt-1">
          描述识字小报的场景主题（支持：超市、医院、公园、动物园、学校、厨房）
        </p>
      </div>

      <div className="mb-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          小报标题 *
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="例如：走进超市、快乐医院、美丽的公园..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
        <p className="text-xs text-gray-500 mt-1">
          显示在小报顶部的大标题
        </p>
      </div>
    </div>
  );
}
