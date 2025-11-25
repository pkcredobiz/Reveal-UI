import { CButton } from '@coreui/react';
import React, { useState } from 'react';

function CopyButton({ textToCopy }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset "Copied!" message after 2 seconds
    } catch (err) {
      console.error('Failed to copy text: ', err);
      alert('Failed to copy text. Please try again.');
    }
  };

  return (
    <CButton color="primary" onClick={handleCopy}>
                     {copied ? 'Copied!' : 'Copy'}
                  </CButton>

  );
}

export default CopyButton;