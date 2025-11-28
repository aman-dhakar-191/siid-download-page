import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-4">SIID IDE</h3>
          <p className="text-gray-300 text-sm max-w-2xl mx-auto">
            Salesforce Intelligence Integrated Development - 
            A specialized VS Code distribution for Salesforce development.
          </p>
          <p className="text-gray-400 text-xs mt-4">
            © 2025 Conscendo Technologies.
          </p>
        </div>
      </div>
    </footer>
  );
};