"use client";
import { useMemo, useState } from "react";

/* --- Dummy data --- */
const DUMMY_LISTINGS = [
  { id: 1, name: "Amit", title: "Bed in 2BHK near Whitefield", city: "Bangalore", area: "Whitefield", price: 8000, genderPref: "Male", amenities: ["Wi-Fi", "Washing Machine", "Geyser"] },
  { id: 2, name: "Riya", title: "Sharing room in Koramangala PG", city: "Bangalore", area: "Koramangala", price: 9500, genderPref: "Female", amenities: ["Meals", "Housekeeping"] },
  { id: 3, name: "Suresh", title: "Flatshare near HiTech City", city: "Hyderabad", area: "Madhapur", price: 6500, genderPref: "Male", amenities: ["Wi-Fi", "AC"] },
  { id: 4, name: "Anita", title: "1 bed in 2BHK, Hinjewadi", city: "Pune", area: "Hinjewadi", price: 7200, genderPref: "Female", amenities: ["Wi-Fi", "Parking"] },
];

export default function HomePage() {
  const [q, setQ] = useState("");
  const [minBudget, setMinBudget] = useState("");
  const [maxBudget, setMaxBudget] = useState("");

  // Filter logic
  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    return DUMMY_LISTINGS.filter((item) => {
      const matchesQuery =
        !query ||
        item.city.toLowerCase().includes(query) ||
        item.area.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query);

      const minOk = minBudget === "" || item.price >= Number(minBudget);
      const maxOk = maxBudget === "" || item.price <= Number(maxBudget);

      return matchesQuery && minOk && maxOk;
    });
  }, [q, minBudget, maxBudget]);

  // Handle form submit
  const handleSearch = (e) => {
    e.preventDefault();
    // nothing extra needed because filtering is reactive
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Find Your Perfect Roommate
          </h1>
          <p className="mt-3 text-white/90 max-w-2xl mx-auto">
            Search shared rooms in tech hubs like Bangalore, Hyderabad, Pune and more.
          </p>

          {/* Search Form */}
          <form
            onSubmit={handleSearch}
            className="mt-8 mx-auto flex flex-col md:flex-row gap-3 md:gap-0 max-w-3xl rounded-xl overflow-hidden bg-white shadow-lg"
          >
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="City or area (e.g., Bangalore, Koramangala)"
              className="flex-1 px-4 py-3 text-gray-800 outline-none"
            />
            <input
              type="number"
              min="0"
              value={minBudget}
              onChange={(e) => setMinBudget(e.target.value)}
              placeholder="Min ₹"
              className="w-full md:w-32 px-3 py-3 border-t md:border-t-0 md:border-l text-gray-800 outline-none"
            />
            <input
              type="number"
              min="0"
              value={maxBudget}
              onChange={(e) => setMaxBudget(e.target.value)}
              placeholder="Max ₹"
              className="w-full md:w-32 px-3 py-3 border-t md:border-t-0 md:border-l text-gray-800 outline-none"
            />
            <button
              type="submit"
              className="bg-blue-500 px-6 py-3 font-semibold text-white hover:bg-blue-600 transition"
            >
              Search
            </button>
          </form>

          <p className="mt-3 text-sm text-white/90">
            Try: <span className="font-semibold">Bangalore</span>,{" "}
            <span className="font-semibold">Koramangala</span>,{" "}
            <span className="font-semibold">6500</span>
          </p>
        </div>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Results</h2>
          <span className="text-sm text-gray-500">
            {results.length} match{results.length !== 1 ? "es" : ""}
          </span>
        </div>

        {results.length === 0 ? (
          <div className="rounded-xl border bg-white p-8 text-center text-gray-600">
            No matches yet. Try a different city/area or adjust your budget.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-xl border shadow-sm hover:shadow-md transition overflow-hidden"
              >
                <div className="h-36 bg-gradient-to-br from-gray-100 to-gray-200" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {item.area}, {item.city} • <span className="font-medium">{item.genderPref}</span>
                  </p>
                  <p className="mt-2 text-blue-700 font-bold">₹{item.price.toLocaleString()}/month</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.amenities.map((a) => (
                      <span key={a} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                        {a}
                      </span>
                    ))}
                  </div>
                  <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                    View Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} Roommate Finder — built for learning & portfolio.
        </div>
      </footer>
    </main>
  );
}
