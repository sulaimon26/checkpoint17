import React, { useState } from "react";

export default function Filter({ setFilterTitle, setFilterRate }) {
  const [title, setTitle] = useState("");
  const [rate, setRate] = useState(0);

  const handleSearch = () => {
    setFilterTitle(title);
    setFilterRate(rate);
  };

  return (
    <div className="filter-container">
      <input
        type="text"
        placeholder="Search by title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select value={rate} onChange={(e) => setRate(Number(e.target.value))}>
        <option value={0}>All Ratings</option>
        <option value={1}>⭐ 1+</option>
        <option value={2}>⭐ 2+</option>
        <option value={3}>⭐ 3+</option>
        <option value={4}>⭐ 4+</option>
        <option value={5}>⭐ 5</option>
      </select>
      <button className="search-btn" onClick={handleSearch}>
        🔍 Search
      </button>
    </div>
  );
}
