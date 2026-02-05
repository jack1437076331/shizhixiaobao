/**
 * Vocabulary List - Display generated vocabulary
 */

export function VocabularyList({ vocabulary }) {
  if (!vocabulary || vocabulary.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">📚 生成的词汇表</h2>

      <div className="space-y-4">
        {vocabulary.map((category, idx) => (
          <div key={idx}>
            <h3 className="text-sm font-medium text-amber-600 mb-2">
              {category.category}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {category.words.map((word, wordIdx) => (
                <div
                  key={wordIdx}
                  className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-lg p-3 text-center hover:shadow-md transition-shadow"
                >
                  <p className="text-xs text-gray-600">{word.pinyin}</p>
                  <p className="text-lg font-bold text-gray-800">{word.chinese}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
