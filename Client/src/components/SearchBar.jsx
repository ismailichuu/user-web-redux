import { Search } from "lucide-react";
import React, { useRef, useEffect } from "react";

const SearchBar = React.memo(({ searchTerm, setSearchTerm }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (document.activeElement !== inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return (
    <div className="flex items-center mb-6 bg-gray-100 rounded-2xl px-4 py-3 shadow-inner">
      <Search className="text-gray-500" size={18} />
      <input
        ref={inputRef}
        type="text"
        placeholder="Search by name or email..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="bg-transparent w-full outline-none ml-3 text-gray-700 text-sm"
      />
      {searchTerm && (
        <button
          onClick={() => setSearchTerm("")}
          className="text-gray-400 hover:text-gray-600 text-xs font-medium"
        >
          ✕
        </button>
      )}
    </div>
  );
});

export default SearchBar;
