import './PartSelector.css';
import Select from 'react-select';
import {
  moboOptions,
  cpuOptions,
  gpuOptions,
  psuOptions,
  ramOptions,
  storageOptions,
  m2Options,
  caseOptions
} from './PCcomponentsDatabase';

const partOptionsMap = {
  "Motherboard (MOBO)": moboOptions,
  "Processor (CPU)": cpuOptions,
  "Graphics Card (GPU)": gpuOptions,
  "Power Supply (PSU)": psuOptions,
  "Memory (RAM)": ramOptions,
  "Storage": storageOptions,
  "M.2 SSD": m2Options,
  "Case": caseOptions,
};

function PartSelector({ part, selectedValue, setSelectedValue, selectedMOBO }) {
  let options = partOptionsMap[part.name] || [];

  // Compatibility filtering
  if (selectedMOBO) {
    switch (part.name) {
      case "Processor (CPU)":
        options = options.filter(cpu => cpu.socket === selectedMOBO.socket);
        break;
      case "Memory (RAM)":
        options = options.filter(ram => ram.type === selectedMOBO.ramType);
        break;
      case "Storage":
        options = options.filter(storage => storage.interface === "SATA");
        break;
      case "M.2 SSD":
        options = options.filter(m2 => m2.interface === "NVMe");
        break;
      case "Case":
        options = options.filter(c => c.formFactor.includes(selectedMOBO.formFactor));
        break;
      default:
        break;
    }
  }

  // React-Select expects { value, label } format
  const reactSelectOptions = options.map(opt => ({
    value: opt.id,
    label: `${opt.name} (₱${opt.price.toLocaleString()})`,
    data: opt
  }));

  return (
    <div className="PartSelectorContainer">
      <h1>{part.name}</h1>
      <h4>Select a {part.name} for your build</h4>
      <Select
        className="PartSelector"
        value={selectedValue ? {
          value: selectedValue.id,
          label: `${selectedValue.name} (₱${selectedValue.price.toLocaleString()})`,
          data: selectedValue
        } : null}
        onChange={(selectedOption) => {
          setSelectedValue(selectedOption ? selectedOption.data : null);
        }}
        options={reactSelectOptions}
        isSearchable
        isClearable // Add this prop
        placeholder={`-- Select ${part.name} --`}
      />
    </div>
  );
}

export default PartSelector;
