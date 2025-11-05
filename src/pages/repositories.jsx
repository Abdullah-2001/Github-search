import { useEffect, useRef, useState } from "react";

import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUserRepos } from "../store/users/userThunks";

import Repository from "../components/repositories/repository";
import SkeletonLoader from "../components/ui/skeleton";
import Button from "../components/ui/button";
import Dropdown from "../components/ui/dropdown";
import Input from "../components/ui/input";

import { size } from "../utils/responsiveFonts";
import { colors } from "../utils/colors";
import SvgIcon from "../assets/icons/svg/icons";

import useFilterSort from "../hooks/useFilterSort";

import { dropdownOptions, dropdownOptions2 } from '../mock/mockData';
import usePagination from "../hooks/usePagination";

const Repositories = () => {

  const dispatch = useDispatch();
  const repositories = useSelector((state) => state.repos);
  const loading = useSelector((state) => state.fetchingRepos);

  const { searchTerm, filterByName, handleSort, handleFilter, filteredAndSortedRepos } = useFilterSort(repositories);
  const { currentPage, totalPages, paginatedData: paginatedRepos, goToNextPage, goToPrevPage } = usePagination(filteredAndSortedRepos, 10);
  const { username } = useParams();

  const [open, setOpen] = useState(false);
  const [openFilterDropdown, setOpenFilterDropdown] = useState(false);

  const sortRef = useRef(null);
  const filterRef = useRef(null);

  useEffect(() => {
    if (username) {
      dispatch(getUserRepos(username));
    }
  }, [username, dispatch]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        sortRef.current &&
        !sortRef.current.contains(event.target) &&
        filterRef.current &&
        !filterRef.current.contains(event.target)
      ) {
        setOpen(false);
        setOpenFilterDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8 flex flex-col items-center">
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center text-gray-800 mb-6">
        {username ? `${username}'s Repositories` : "Repositories"}
      </h1>

      <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 w-full max-w-3xl">
        <Input
          placeholder="Search repositories..."
          className="w-full lg:w-[600px] sm:w-[400px] h-10 p-4 font-medium border-[1px] rounded-[6px]"
          style={{ fontSize: size.paragraphMedium, borderColor: colors.lightGrey3 }}
          value={searchTerm}
          onChange={(e) => filterByName(e.target.value)}
        />
        <div ref={sortRef} className="relative inline-block text-left">
          <Button
            className="py-[15px] px-[15px] w-24 h-10 rounded-[10px] font-medium"
            variant="primary"
            style={{ fontSize: size.paragraphMedium }}
            icon={<SvgIcon name="chevronDown" />}
            iconPosition="right"
            onClick={() => {
              setOpen(!open)
              setOpenFilterDropdown(false)
            }}
          >
            Sort By
          </Button>
          {open && <Dropdown options={dropdownOptions} handleFilterSort={handleSort} />}
        </div>
        <div ref={filterRef} className="relative inline-block text-left">
          <Button
            className="py-[15px] px-[15px] w-24 h-10 rounded-[10px] font-medium"
            variant="primary"
            style={{ fontSize: size.paragraphMedium }}
            icon={<SvgIcon name="chevronDown" />}
            iconPosition="right"
            onClick={() => {
              setOpenFilterDropdown(!openFilterDropdown)
              setOpen(false)
            }}
          >
            Filter By
          </Button>
          {openFilterDropdown && <Dropdown options={dropdownOptions2} handleFilterSort={handleFilter} />}
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-7xl">
          {[...Array(8)].map((_, i) => <SkeletonLoader key={i} count={1} width="100%" height={200} />)}
        </div>
      )}

      {!loading && filteredAndSortedRepos?.length === 0 && (
        <p className="text-center text-gray-600 text-base sm:text-lg">
          No repositories found.
        </p>
      )}

      {!loading && filteredAndSortedRepos?.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-7xl">
            {paginatedRepos.map((repo) => <Repository key={repo.id} data={repo} />)}
          </div>
          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-[10px] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </Button>
            <span className="text-gray-700 font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-[10px] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </Button>
          </div>
        </>
      )}

    </div>
  );
};

export default Repositories;
