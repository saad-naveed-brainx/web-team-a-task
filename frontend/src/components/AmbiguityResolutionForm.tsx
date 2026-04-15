import React, { useState } from 'react';

interface AmbiguityResolutionFormProps {
  briefId: string;
  ambiguities: string[];
  onSubmitResolutions: (resolutions: { ambiguity: string; clarification: string }[]) => void;
  loading: boolean;
}

const AmbiguityResolutionForm: React.FC<AmbiguityResolutionFormProps> = ({ briefId, ambiguities, onSubmitResolutions, loading }) => {
  const [resolutions, setResolutions] = useState<{ [key: string]: string }>({});

  const handleClarificationChange = (ambiguity: string, clarification: string) => {
    setResolutions((prev) => ({ ...prev, [ambiguity]: clarification }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedResolutions = ambiguities.map((ambiguity) => ({
      ambiguity: ambiguity,
      clarification: resolutions[ambiguity] || '',
    }));
    onSubmitResolutions(formattedResolutions);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Clarify Requirements for Brief ID: {briefId}</h2>
      <p>Please provide more details for the following:</p>
      {ambiguities.map((ambiguity, index) => (
        <div key={index}>
          <p><strong>Ambiguity {index + 1}:</strong> {ambiguity}</p>
          <textarea
            value={resolutions[ambiguity] || ''}
            onChange={(e) => handleClarificationChange(ambiguity, e.target.value)}
            placeholder="Enter your clarification here..."
            rows={3}
            cols={50}
            disabled={loading}
          ></textarea>
          <br />
        </div>
      ))}
      <button type="submit" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Clarifications'}
      </button>
    </form>
  );
};

export default AmbiguityResolutionForm;
