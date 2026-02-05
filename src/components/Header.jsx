/**
 * Header component
 */

export function Header() {
  return (
    <header className="bg-gradient-to-r from-amber-400 to-orange-400 text-white py-6 px-4 shadow-lg">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">🎨 儿童识字小报生成器</h1>
        <p className="text-amber-100 text-sm md:text-base">
          输入主题和标题，AI 自动生成精美识字小报
        </p>
      </div>
    </header>
  );
}
