
import { useState } from "react";

function Seach({ onSearch }) {
  const [inputValue, setInputValue] = useState('');
  
  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(inputValue);
  }
  
  return (
    <form className="flex w-full h-[40px]" onSubmit={handleSearch}>
      <input 
        onChange={(e) => setInputValue(e.target.value)} 
        value={inputValue}
        className="text-white px-2 bg-gray-700 w-[80%] h-full" 
        type="search" 
        placeholder="Buscar..." 
      />
      <button className="bg-blue-500 text-white w-[20%] h-full" type="submit">
        Buscar
      </button>
    </form>
  );
}

export default Seach;
