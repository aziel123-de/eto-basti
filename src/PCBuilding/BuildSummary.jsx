import './BuildSummary.css';
import ComponentSpecs from './ComponentSpecs';
import React from 'react';

function BuildSummary({ selectedParts }) {
  // Convert selectedParts object to a flat array of all selected parts (filter out null/undefined)
  const allParts = Object.values(selectedParts).flat().filter(Boolean);
  const TOTAL_PART_COUNT = 10; // You can tweak this depending on required parts
  const selectedCount = allParts.length;
  const progress = Math.min(Math.round((selectedCount / TOTAL_PART_COUNT) * 100), 100);

  const estimatedPrice = allParts.reduce((total, part) => {
    return part?.price ? total + part.price : total;
  }, 0);

  return (
    <div className='BuildSummary'>
      <h1>Build Summary</h1>

      <p>Build Completion: {progress}%</p>
      <div className="ProgressBar">
        <div className="ProgressFill" style={{ width: `${progress}%` }}></div>
      </div>

      <div className='SelectedComponentsBox'>
        {allParts.map((part, index) =>
          part ? (
            <div className="ComponentCard" key={index}>
              <ComponentSpecs
                part={part}
                type={part.type || part.componentType || "Component"}
              />
            </div>
          ) : null
        )}
      </div>

      <h1 className='Price'>Estimated Price: ₱{estimatedPrice.toLocaleString()}</h1>
      <h2>Compatibility:</h2>
      <p>Coming soon: Real-time compatibility checks!</p>
    </div>
  );
}

export default BuildSummary;
