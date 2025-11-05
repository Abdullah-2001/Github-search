import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { colors } from '../../utils/colors';

function SkeletonLoader({
    count = 0,
    width,
    height,
    circle = false,
    className
}) {
    return (
        <Skeleton
            count={count}
            width={width}
            height={height}
            circle={circle}
            className={className}
            baseColor={colors.lightGrey}
        />
    )
}

export default SkeletonLoader;