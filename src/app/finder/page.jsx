"use client";

import { useState } from "react";
import styles from "./finder.module.css";
import Image from "next/image";

export default function Finder() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (query.trim() === "") return;

    try {
      // send a GET request to unsplash API with the query
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${query}&client_id=hJPEDPnkC3IhI_7WYaBPlLHB94X3S02oVgCAY0njT3c`
      );

      // extract JSON response
      const data = await response.json();

      // update the results state with the fetched data
      setResults(data.results);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  // JSX to render finder component
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Finder App</h1>
      <form id="search-form" onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          id="search-query"
          placeholder="Search for photos..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          Search
        </button>
      </form>
      <div id="results" className={styles.results}>
        {results.map((photo, index) => (
          <Image
            key={photo.id + index}
            src={photo.urls.regular}
            alt={photo.alt_description}
            width={500}
            height={500}
            className={styles.image}
          />
        ))}
      </div>
    </div>
  );
}
