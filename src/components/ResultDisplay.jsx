/**
 * Result Display - Generated image and actions
 */

export function ResultDisplay({ imageUrl, onDownload, onRegenerate }) {
  const handleDownload = async () => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = '识字小报.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      alert('下载失败，请右键图片另存为');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
      {/* Success header */}
      <div className="bg-gradient-to-r from-green-400 to-emerald-400 text-white py-4 px-6">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✨</span>
          <h2 className="text-lg font-semibold">生成成功！</h2>
        </div>
      </div>

      {/* Image container */}
      <div className="p-6">
        <div className="flex justify-center mb-4">
          <img
            src={imageUrl}
            alt="生成的识字小报"
            className="max-w-full h-auto rounded-lg shadow-lg"
            style={{ maxWidth: '400px' }}
          />
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 justify-center">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all shadow-md"
          >
            <span>💾</span>
            <span>下载图片</span>
          </button>
          <button
            onClick={onRegenerate}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-400 text-white rounded-lg hover:shadow-lg transition-all shadow-md"
          >
            <span>🔄</span>
            <span>重新生成</span>
          </button>
        </div>
      </div>
    </div>
  );
}
