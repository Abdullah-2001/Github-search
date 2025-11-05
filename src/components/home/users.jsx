import Input from '../ui/input'
import { size } from '../../utils/responsiveFonts'
import Button from '../ui/button'
import SkeletonLoader from '../ui/skeleton'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { getUser } from '../../store/users/userThunks'
import useDebounce from '../../hooks/useDebounce'
import User from './user'
import Error from '../common/error'
import useNavigator from '../../hooks/useNavigator'

const Users = () => {

    const [searchTerm, setSearchTerm] = useState('')

    const loading = useSelector((state) => state.loading)
    const fetchingRepos = useSelector((state) => state.fetchingRepos)
    const data = useSelector((state) => state.data)
    const error = useSelector((state) => state.error)

    const dispatch = useDispatch()
    const { goToRepositories } = useNavigator()
    const { searchValue } = useDebounce(searchTerm, 1000)

    const handleNavigate = (username) => {
        goToRepositories(username)
    }

    function handleSearchAsync() {
        dispatch(getUser(searchValue))
    }

    useEffect(() => {
        if (searchValue) {
            handleSearchAsync()
        }
    }, [searchValue])

    return (
        <>
            <h1 className='font-bold text-center' style={{ fontSize: size.h1 }}>The future of building happens together</h1>
            <h1 className='font-regular w-full lg:w-[600px] text-center' style={{ fontSize: size.h5 }}>
                Tools and trends evolve, but collaboration endures. With GitHub, developers, agents, and code come together on one platform.
            </h1>
            <div className='mt-4 bg-white h-16 px-1 rounded-[10px] flex justify-center items-center'>
                <Input
                    placeholder='Search users'
                    className='w-full lg:w-[600px] sm:w-[400px] h-10 p-4 font-medium'
                    style={{ fontSize: size.paragraphMedium }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Button
                    className={`py-[15px] px-[15px] w-32 h-14 ml-2 rounded-[10px] font-medium`}
                    variant="primary"
                    style={{ fontSize: size.paragraphMedium }}
                    icon={loading ? 'spinner' : ''}
                    iconPosition="left"
                    disabled={loading || searchTerm === ""}
                    onClick={handleSearchAsync}
                >
                    Search
                </Button>
            </div>
            {loading && <SkeletonLoader count={1} width={370} height={434} />}
            {data && <User data={data} handleNavigate={handleNavigate} loading={fetchingRepos} />}
            {error && <Error message={error?.message || ''} />}
        </>
    )
}

export default Users;