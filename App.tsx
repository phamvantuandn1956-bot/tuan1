
import React, { useState, useCallback } from 'react';
import { generateImage } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import Spinner from './components/Spinner';

interface UploadedImage {
  base64: string;
  mimeType: string;
  dataUrl: string;
}

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        const [header, base64Data] = dataUrl.split(',');
        const mimeType = header.match(/:(.*?);/)?.[1];

        if (base64Data && mimeType) {
          setUploadedImage({ base64: base64Data, mimeType, dataUrl });
          setGeneratedImageUrl(null);
          setError(null);
        } else {
            setError("Could not parse the uploaded image file.");
        }
      };
      reader.onerror = () => {
          setError("Failed to read the image file.");
      }
      reader.readAsDataURL(file);
    } else {
        setError("Please upload a valid JPG or PNG image.");
    }
  };

  const handleGenerate = useCallback(async () => {
    if (!uploadedImage) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const prompt = "Render the subject of this image in the style of a vintage, old-fashioned photograph. Add a slight sepia tone and grainy texture.";
      const generatedBase64 = await generateImage(uploadedImage.base64, uploadedImage.mimeType, prompt);
      setGeneratedImageUrl(`data:image/png;base64,${generatedBase64}`);
    } catch (err) {
      console.error(err);
      setError("Failed to generate image. Please check the console for details.");
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-sans">
      <header className="p-4 sm:p-6 bg-gray-800/50 backdrop-blur-sm border-b border-gray-700">
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-cyan-400">Gemini Image Stylizer</h1>
        <p className="text-center text-gray-400 mt-1">Transform your photos into vintage art</p>
      </header>
      
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
          {/* Left Column: Inputs */}
          <div className="bg-gray-800 rounded-xl shadow-2xl p-6 flex flex-col">
            <h2 className="text-xl font-semibold mb-4 text-cyan-300">1. Upload Your Image</h2>
            <p className="text-gray-400 mb-6 text-sm">Upload a picture of a model, person, or character. JPG and PNG formats are supported.</p>
            <ImageUploader onFileChange={handleFileChange} previewUrl={uploadedImage?.dataUrl} />
            <button
              onClick={handleGenerate}
              disabled={!uploadedImage || isLoading}
              className="mt-auto w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75"
            >
              {isLoading ? 'Generating...' : '2. Generate Images'}
            </button>
          </div>

          {/* Right Column: Output */}
          <div className="bg-gray-800 rounded-xl shadow-2xl p-6 flex flex-col items-center justify-center min-h-[400px] lg:min-h-0">
             <h2 className="text-xl font-semibold mb-4 text-cyan-300 self-start">Generated Image</h2>
            <div className="w-full h-full flex items-center justify-center border-2 border-dashed border-gray-600 rounded-lg p-4">
              {isLoading && <Spinner />}
              {error && <p className="text-red-400 text-center">{error}</p>}
              {!isLoading && !error && generatedImageUrl && (
                <img
                  src={generatedImageUrl}
                  alt="Generated"
                  className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                />
              )}
              {!isLoading && !error && !generatedImageUrl && (
                <div className="text-center text-gray-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="mt-2">Your stylized image will appear here.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
