"use client";

import { useState, type ReactNode } from "react";
import advanced from "@/styles/advanced.module.css";
import editorial from "@/styles/editorial.module.css";

interface FilterEntry {
  readonly id: string;
  readonly categories: readonly string[];
  readonly technologies: readonly string[];
  readonly flagship: boolean;
  readonly card: ReactNode;
}

export function ProjectFilters({ entries }: { readonly entries: readonly FilterEntry[] }) {
  const [technology, setTechnology] = useState("");
  const [category, setCategory] = useState("");
  const technologies = [...new Set(entries.flatMap((entry) => entry.technologies))].sort();
  const categories = [...new Set(entries.flatMap((entry) => entry.categories))].sort();
  const matches = entries.filter((entry) =>
    (!technology || entry.technologies.includes(technology)) &&
    (!category || entry.categories.includes(category))
  );
  const supporting = matches.filter((entry) => !entry.flagship);

  return (
    <>
      <fieldset className={advanced.filters}>
        <legend>Filter featured projects</legend>
        <label>
          <span>Technology</span>
          <select value={technology} onChange={(event) => setTechnology(event.target.value)}>
            <option value="">All technologies</option>
            {technologies.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        <label>
          <span>Engineering category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {categories.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        <button type="button" onClick={() => { setTechnology(""); setCategory(""); }}>Clear filters</button>
      </fieldset>
      <p role="status" className={advanced.filterStatus}>
        {matches.length === 0 ? "No featured projects match these filters." :
          `${matches.length} featured ${matches.length === 1 ? "project" : "projects"}`}
      </p>
      {matches.find((entry) => entry.flagship)?.card}
      {supporting.length > 0 && (
        <div className={editorial.projectGrid}>
          {supporting.map(({ id, card }) => <div className={advanced.projectSlot} key={id}>{card}</div>)}
        </div>
      )}
    </>
  );
}
