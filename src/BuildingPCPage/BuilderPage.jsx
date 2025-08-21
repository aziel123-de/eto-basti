
import React, { useState } from 'react';
import './BuilderPage.css';
import PartSelector from '../PCBuilding/PartSelector';
import Header from '../HomepageForm/Header';
import BuildSummary from '../PCBuilding/BuildSummary';

function BuilderPage() {
  const [selectedMOBO, setSelectedMOBO] = useState(null);
  const [selectedCPU, setSelectedCPU] = useState(null);
  const [selectedGPUs, setSelectedGPUs] = useState([]);
  const [selectedRAMs, setSelectedRAMs] = useState([]);
  const [selectedM2s, setSelectedM2s] = useState([]);
  const [selectedStorage, setSelectedStorage] = useState([]);
  const [selectedPSU, setSelectedPSU] = useState(null);
  const [selectedCase, setSelectedCase] = useState(null);

  // Compose build summary parts as needed for BuildSummary
  const buildSummaryParts = {
    mobo: selectedMOBO,
    cpu: selectedCPU,
    gpus: selectedGPUs,
    rams: selectedRAMs,
    m2s: selectedM2s,
    storage: selectedStorage,
    psu: selectedPSU,
    case: selectedCase,
  };

  return (
    <>
      <div className="builder-header-wrapper">
        <Header />
      </div>
      <main className='PC-Builder-Content'>
        <div className='Note'>
          <h1>Note on Compatibility Availability</h1>
          <h3>
            PC Planner focuses on components readily available in the Philippine market.
            Some older components or certain Chinese brands may not be included due to
            local availability issues. All prices are in Philippine Peso (₱) and are approximate.
          </h3>
        </div>
        <div className="BuilderPageLayout">
          <div className="LeftColumn">
            <h1>Computer Parts</h1>
            <PartSelector
              part={{ name: "Motherboard (MOBO)" }}
              selectedValue={selectedMOBO}
              setSelectedValue={(value) => {
                setSelectedMOBO(value);
                setSelectedRAMs([]);
                setSelectedGPUs([]);
                setSelectedM2s([]);
                setSelectedStorage([]);
              }}
            />
            <PartSelector part={{ name: "Processor (CPU)" }} selectedValue={selectedCPU} setSelectedValue={setSelectedCPU} />
            <PartSelector
              part={{ name: "Graphics Card (GPU)" }}
              selectedValue={selectedGPUs[0]}
              setSelectedValue={(value) => {
                const updated = [...selectedGPUs];
                updated[0] = value;
                setSelectedGPUs(updated);
              }}
            />
            {Array.from({ length: Math.max(0, (selectedMOBO?.gpuSlots || 1) - 1) }).map((_, index) => (
              <PartSelector
                key={`gpu-${index + 1}`}
                part={{ name: "Graphics Card (GPU)" }}
                selectedValue={selectedGPUs[index + 1]}
                setSelectedValue={(value) => {
                  const updated = [...selectedGPUs];
                  updated[index + 1] = value;
                  setSelectedGPUs(updated);
                }}
              />
            ))}
            {Array.from({ length: selectedMOBO?.ramSlots || 0 }).map((_, index) => (
              <PartSelector
                key={`ram-${index}`}
                part={{ name: "Memory (RAM)" }}
                selectedValue={selectedRAMs[index]}
                setSelectedValue={(value) => {
                  const updated = [...selectedRAMs];
                  updated[index] = value;
                  setSelectedRAMs(updated);
                }}
                selectedMOBO={selectedMOBO}
              />
            ))}
            {Array.from({ length: selectedMOBO?.m2Slots || 0 }).map((_, index) => (
              <PartSelector
                key={`m2-${index}`}
                part={{ name: "M.2 SSD" }}
                selectedValue={selectedM2s[index]}
                setSelectedValue={(value) => {
                  const updated = [...selectedM2s];
                  updated[index] = value;
                  setSelectedM2s(updated);
                }}
              />
            ))}
            {Array.from({ length: selectedMOBO?.storageSlots || 0 }).map((_, index) => (
              <PartSelector
                key={`storage-${index}`}
                part={{ name: "Storage" }}
                selectedValue={selectedStorage[index]}
                setSelectedValue={(value) => {
                  const updated = [...selectedStorage];
                  updated[index] = value;
                  setSelectedStorage(updated);
                }}
              />
            ))}
            <PartSelector part={{ name: "Power Supply (PSU)" }} selectedValue={selectedPSU} setSelectedValue={setSelectedPSU} />
            <PartSelector part={{ name: "Case" }} selectedValue={selectedCase} setSelectedValue={setSelectedCase} />
            <h1>Pheripirals</h1>
          </div>
          <div className="RightColumn">
            <BuildSummary selectedParts={buildSummaryParts} />
          </div>
        </div>
      </main>
    </>
  );
}

export default BuilderPage;
