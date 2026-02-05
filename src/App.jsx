import { useEffect } from 'react';
import { Header } from './components/Header.jsx';
import { ConfigPanel } from './components/ConfigPanel.jsx';
import { InputForm } from './components/InputForm.jsx';
import { LoadingSpinner } from './components/LoadingSpinner.jsx';
import { ResultDisplay } from './components/ResultDisplay.jsx';
import { VocabularyList } from './components/VocabularyList.jsx';
import { ErrorMessage } from './components/ErrorMessage.jsx';
import { useImageGeneration } from './hooks/useImageGeneration.js';
import { useAppStore } from './store/appStore.js';

function App() {
  const {
    hydrate,
    generatedVocabulary,
    imageUrl,
    error,
    generationStatus,
    resetGeneration
  } = useAppStore();

  const { generate, isGenerating } = useImageGeneration();

  // Initialize from localStorage on mount
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Config Panel */}
        <ConfigPanel />

        {/* Input Form */}
        <InputForm />

        {/* Generate Button */}
        {!isGenerating && (
          <button
            onClick={generate}
            className="w-full py-4 bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
          >
            ✨ 生成识字小报
          </button>
        )}

        {/* Loading Spinner */}
        {isGenerating && generationStatus !== 'error' && (
          <LoadingSpinner
            status={generationStatus}
            pollingAttempts={useAppStore.getState().pollingAttempts}
          />
        )}

        {/* Error Message */}
        {generationStatus === 'error' && (
          <ErrorMessage
            error={error}
            onRetry={generate}
            onCancel={() => resetGeneration()}
          />
        )}

        {/* Result Display */}
        {generationStatus === 'success' && imageUrl && (
          <ResultDisplay
            imageUrl={imageUrl}
            onRegenerate={() => {
              resetGeneration();
              generate();
            }}
          />
        )}

        {/* Vocabulary List */}
        {generatedVocabulary && (
          <VocabularyList vocabulary={generatedVocabulary} />
        )}

        {/* Footer */}
        <footer className="mt-8 text-center text-sm text-gray-600">
          <p>儿童识字小报生成器 - AI 驱动的教育内容创作工具</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
