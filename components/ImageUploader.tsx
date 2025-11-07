
import React from 'react';

interface ImageUploaderProps {
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  previewUrl: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onFileChange, previewUrl }) => {
  return (
    <div className="flex-grow flex flex-col mb-6">
      <label
        htmlFor="image-upload"
        className="flex-grow flex flex-col justify-center items-center w-full border-2 border-dashed border-gray-600 hover:border-cyan-400 rounded-lg cursor-pointer transition-colors duration-300 bg-gray-800/50 p-4"
      >
        {previewUrl ? (
          <img src={previewUrl} alt="Preview" className="max-h-64 object-contain rounded-md" />
        ) : (
          <div className="text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-4-4V6a4 4 0 014-4h10a4 4 0 014 4v6a4 4 0 01-4 4H7z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m3-3H7" />
            </svg>
            <p className="mt-2 text-sm text-gray-400">
              <span className="font-semibold text-cyan-400">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
          </div>
        )}
        <input
          id="image-upload"
          name="image-upload"
          type="file"
          className="sr-only"
          accept="image/png, image/jpeg"
          onChange={onFileChange}
        />
      </label>
      {previewUrl && (
         <button 
           onClick={() => {
             const input = document.getElementById('image-upload') as HTMLInputElement;
             if (input) input.click();
           }}
           className="mt-4 text-sm text-cyan-400 hover:text-cyan-300"
         >
           Choose a different image
         </button>
      )}
    </div>
  );
};

export default ImageUploader;
