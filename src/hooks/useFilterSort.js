import { useState, useCallback, useMemo } from "react";

const useFilterSort = (repositories = []) => {

  const [searchTerm, setSearchTerm] = useState("");
  const [sortType, setSortType] = useState(null);
  const [filterType, setFilterType] = useState(null);

  const filterByName = useCallback((name) => {
    setSearchTerm(name.toLowerCase());
  }, []);

  const handleSort = useCallback((type) => {
    setSortType(type.type);
  }, []);

  const handleFilter = useCallback((type) => {
    setFilterType(type.type);
  }, []);

  const filteredAndSortedRepos = useMemo(() => {
    if (!repositories) return [];
    let repos = [...repositories];
    if (searchTerm.trim()) {
      repos = repos.filter((repo) => repo.name.toLowerCase().includes(searchTerm));
    }
    if (filterType) {
      repos = repos.filter((repo) => repo.stargazers_count === filterType);
    }
    if (sortType === "A-Z") {        
      repos.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortType === "Z-A") {
      repos.sort((a, b) => b.name.localeCompare(a.name));
    }
    return repos;
  }, [repositories, searchTerm, sortType, filterType]);

  return {
    searchTerm,
    sortType,
    filterByName,
    handleSort,
    handleFilter,
    filteredAndSortedRepos,
  };
};

export default useFilterSort;