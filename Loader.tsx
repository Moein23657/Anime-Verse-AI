
import React from 'react';

const Loader: React.FC<{ text?: string }> = ({ text = "در حال بارگذاری..." }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-8">
      <div className="w-16 h-16 border-4 border-t-4 border-gray-600 border-t-fuchsia-500 rounded-full animate-spin"></div>
      <p className="text-fuchsia-300">{text}</p>
    </div>
  );
};

export default Loader;
