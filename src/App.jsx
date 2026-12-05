import { useMemo, useState } from "react";
import countriesData from "./countries.json";

function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div style={{ display: "flex", gap: "10px", maxWidth: "420px", marginBottom: "20px" }}>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search countries..."
        aria-label="Search countries"
        style={{
          flex: 1,
          padding: "10px 14px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      {searchQuery && (
        <button
          type="button"
          onClick={() => onSearchChange("")}
          style={{
            padding: "0 14px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#f5f5f5",
            color: "#111",
            cursor: "pointer",
          }}
        >
          Clear
        </button>
      )}
    </div>
  );
}

function CountryCard({ country, onSelectCountry }) {
  return (
    <div
      onClick={() => onSelectCountry?.(country)}
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        overflow: "hidden",
        background: "#fff",
        color: "#111",
        cursor: "pointer",
        boxShadow: "0 2px 6px rgba(0, 0, 0, 0.06)",
      }}
    >
      <img
        src={country.flags.png}
        alt={country.flags.alt || country.name.common}
        style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }}
      />

      <div style={{ padding: "14px" }}>
        <h3 style={{ margin: "0 0 10px" }}>{country.name.common}</h3>
        <p style={{ margin: "4px 0" }}>
          <strong>Capital:</strong> {country.capital?.[0] || "N/A"}
        </p>
        <p style={{ margin: "4px 0" }}>
          <strong>Population:</strong> {country.population.toLocaleString()}
        </p>
        <p style={{ margin: "4px 0" }}>
          <strong>Region:</strong> {country.region}
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [countries] = useState(countriesData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);

  const filteredCountries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return countries;
    return countries.filter((country) =>
      country.name.common.toLowerCase().includes(query)
    );
  }, [countries, searchQuery]);

  if (selectedCountry) {
    const languages = selectedCountry.languages
      ? Object.values(selectedCountry.languages).join(", ")
      : "N/A";

    const currencies = selectedCountry.currencies
      ? Object.values(selectedCountry.currencies)
          .map((curr) => `${curr.name} (${curr.symbol || ""})`.trim())
          .join(", ")
      : "N/A";

    return (
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "24px",
          fontFamily: "sans-serif",
        }}
      >
        <button
          type="button"
          onClick={() => setSelectedCountry(null)}
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#f9fafb",
            color: "#111",
            fontSize: "15px",
            cursor: "pointer",
            marginBottom: "24px",
          }}
        >
          ← Back
        </button>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "28px",
            alignItems: "center",
          }}
        >
          <img
            src={selectedCountry.flags.svg || selectedCountry.flags.png}
            alt={selectedCountry.flags.alt || selectedCountry.name.common}
            style={{
              width: "100%",
              maxHeight: "320px",
              objectFit: "cover",
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
            }}
          />

          <div>
            <h2 style={{ marginTop: 0, marginBottom: "14px" }}>
              {selectedCountry.name.common}
            </h2>
            <p style={{ margin: "6px 0" }}>
              <strong>Official Name:</strong> {selectedCountry.name.official}
            </p>
            <p style={{ margin: "6px 0" }}>
              <strong>Capital:</strong> {selectedCountry.capital?.[0] || "N/A"}
            </p>
            <p style={{ margin: "6px 0" }}>
              <strong>Population:</strong> {selectedCountry.population.toLocaleString()}
            </p>
            <p style={{ margin: "6px 0" }}>
              <strong>Region:</strong> {selectedCountry.region}
            </p>
            <p style={{ margin: "6px 0" }}>
              <strong>Subregion:</strong> {selectedCountry.subregion || "N/A"}
            </p>
            <p style={{ margin: "6px 0" }}>
              <strong>Languages:</strong> {languages}
            </p>
            <p style={{ margin: "6px 0" }}>
              <strong>Currencies:</strong> {currencies}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "24px",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>Countries Explorer</h1>

      <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {filteredCountries.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "40px", fontSize: "18px" }}>
          No countries found
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredCountries.map((country) => (
            <CountryCard
              key={country.cca3}
              country={country}
              onSelectCountry={(clickedCountry) => setSelectedCountry(clickedCountry)}
            />
          ))}
        </div>
      )}
    </div>
  );
}