import { size } from '../../utils/responsiveFonts'

const Error = ({ message }) => {
    return (
        <div>
            <h1 className='font-bold text-center' style={{ fontSize: size.h1 }}>{message}</h1>
            <h1 className='font-regular w-full lg:w-[600px] text-center' style={{ fontSize: size.h5 }}>
                {message === "Network error" ? "500 – Internal Server Error" : "This is not the user you looking for."}
            </h1>
        </div>
    )
}

export default Error