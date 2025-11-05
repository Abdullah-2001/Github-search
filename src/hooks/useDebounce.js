import React, { useEffect, useState } from 'react'

const useDebounce = (searchTerm, delay = 1000) => {
    const [searchValue, setSearchValue] = useState('')
    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchValue(searchTerm)
        }, delay);
        return () => clearTimeout(timer)
    }, [searchTerm])
    return { searchValue }
}

export default useDebounce;