function ComponentSpecs({ part }) {
  if (!part) return null;

  return (
    <div className='ComponentSpecsContainer'>
      <h1>{part.type}</h1>
      <h2>{part.name}</h2>
      <p>₱{part.price?.toLocaleString()}</p>
      <ul>
        {Object.entries(part).map(([key, value]) => {
          if (["id", "name", "price", "type"].includes(key)) return null;
          return (
            <li key={key}>
              <strong>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</strong> {String(value)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
export default ComponentSpecs;