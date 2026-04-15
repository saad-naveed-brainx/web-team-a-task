import React, { useState } from 'react';

interface BriefInputFormProps {
  onSubmit: (briefText: string) => void;
  loading: boolean;
}

const BriefInputForm: React.FC<BriefInputFormProps> = ({ onSubmit, loading }) => {
  const [briefText, setBriefText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(briefText);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Enter Client Brief</h2>
      <textarea
        value={briefText}
        onChange={(e) => setBriefText(e.target.value)}
        placeholder="Paste your raw client brief here..."
        rows={10}
        cols={50}
        disabled={loading}
      ></textarea>
      <br />
      <button type="submit" disabled={loading}>
        {loading ? 'Processing...' : 'Submit Brief'}
      </button>
    </form>
  );
};

export default BriefInputForm;
