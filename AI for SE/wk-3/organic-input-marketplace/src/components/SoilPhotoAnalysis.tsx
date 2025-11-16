// components/SoilPhotoAnalysis.tsx
import React, { useState } from 'react';

export default function SoilPhotoAnalysis() {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setAnalysis(null);
    }
  };

  const analyzePhoto = async () => {
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = async () => {
      const base64data = reader.result?.toString().split(',')[1]; // Remove data mime prefix

      const res = await fetch('/api/vision', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64data }),
      });

      const data = await res.json();
      setAnalysis(data);
      setLoading(false);
    };
  };

  return (
    <div>
      <h2>Soil Photo Analysis</h2>
      <input type="file" accept="image/*" onChange={onFileChange} />
      <button disabled={!file || loading} onClick={analyzePhoto}>
        {loading ? 'Analyzing...' : 'Analyze Soil Photo'}
      </button>
      {analysis && <pre>{JSON.stringify(analysis, null, 2)}</pre>}
    </div>
  );
}
