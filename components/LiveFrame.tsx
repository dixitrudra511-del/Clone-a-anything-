import React, { useMemo } from 'react';

interface LiveFrameProps {
  html: string;
  title: string;
}

const LiveFrame: React.FC<LiveFrameProps> = ({ html, title }) => {
  const srcDoc = useMemo(() => {
    // Inject a script to handle basic error catching within the iframe
    const errorHandling = `
      <script>
        window.onerror = function(message, source, lineno, colno, error) {
          document.body.innerHTML += '<div style="color:red; background:#fee; padding:10px; border:1px solid red; margin:10px; border-radius:4px;">Runtime Error: ' + message + '</div>';
        };
      </script>
    `;
    // Insert error handling after head
    return html.replace('<head>', '<head>' + errorHandling);
  }, [html]);

  return (
    <div className="w-full h-full bg-white rounded-lg overflow-hidden border border-dark-border shadow-2xl">
      <div className="bg-gray-100 border-b border-gray-300 px-4 py-2 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <div className="flex-1 text-center text-xs text-gray-500 font-mono truncate">
          {title || 'untitled-clone.html'}
        </div>
      </div>
      <iframe
        srcDoc={srcDoc}
        title="Live Preview"
        className="w-full h-[calc(100%-2.5rem)]"
        sandbox="allow-scripts allow-same-origin allow-modals allow-forms allow-popups"
      />
    </div>
  );
};

export default LiveFrame;