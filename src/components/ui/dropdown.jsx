const Dropdown = ({ options, handleFilterSort }) => {
    return (
        <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-gray-800 ring-1 ring-white/10 shadow-lg transition-all duration-150 ease-out">
            <div className="py-1">
                {options.map((opt) => (
                    <p
                        onClick={() => handleFilterSort(opt)}
                        key={opt.id}
                        className="cursor-pointer block px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white focus:bg-white/5 focus:text-white focus:outline-none"
                    >
                        {`${opt.name} ${opt?.type ? opt.type : ''}`}
                    </p>
                ))}
            </div>
        </div>
    )
}

export default Dropdown;