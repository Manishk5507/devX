import React, { useState } from 'react';
import Editor from '@monaco-editor/react';

interface LiveEditorProps {
  initialCode?: string;
}

const starter = `import React from 'react';\n\nexport function Demo(){\n  return <h2 style={{color:'#3b82f6'}}>Hello Web Dev!</h2>;\n}`;

const LiveEditor: React.FC<LiveEditorProps> = ({ initialCode = starter }) => {
  const [code, setCode] = useState(initialCode);

  return (
    <div className="space-y-3" aria-label="Live editor">
      <div className="h-64 border border-gray-800 rounded overflow-hidden">
        <Editor
          height="100%"
          defaultLanguage="typescript"
          theme="vs-dark"
          value={code}
          onChange={v => setCode(v || '')}
          options={{ fontSize: 14, minimap: { enabled: false } }}
        />
      </div>
      <iframe
        title="preview"
        className="w-full h-40 border border-gray-800 rounded bg-white text-black"
        sandbox="allow-scripts"
        srcDoc={`<html><body><div id='root'></div><script type='module'>${code}</script></body></html>`}
      />
    </div>
  );
};

export default LiveEditor;
