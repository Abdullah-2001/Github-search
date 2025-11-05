import Badge from "../ui/badge";
import SvgIcon from "../../assets/icons/svg/icons";
import { colors } from "../../utils/colors";
import { size } from '../../utils/responsiveFonts'
import LazyImage from "../ui/lazyLoadImage";
import Button from "../ui/button";

const User = ({ handleNavigate, data, loading }) => {
    return (
        <div className="w-70 bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-200">
            <div className="relative">
                <LazyImage src={data.avatar_url} />
                <Badge
                    text={`${data.followers} followers - ${data.following} followers`}
                    variant="rating"
                    size="md"
                    className="absolute left-1/2 -translate-x-1/2 -bottom-3"
                    leftIcon={<SvgIcon name='user' size={20} color={colors.white} />}
                />
            </div>
            <div className="product-header mb-4 mt-8">
                <h3 style={{ fontSize: size.h5, color: colors.darkGrey }} className='font-bold'>
                    {data.name}
                </h3>
                <p style={{ fontSize: size.paragraph, color: colors.darkGrey }} className='font-medium'>
                    {data.login}
                </p>
                <p style={{ fontSize: size.paragraphMedium, color: colors.darkGrey }} className='font-medium mt-5'>
                    {data.bio || 'Not available'}
                </p>
            </div>
            <Badge
                text={`${data.public_repos || 0} Repositories`}
                variant="rating"
                size="md"
                className="bg-gradient-to-r from-indigo-900 to-red-900"
                leftIcon={<SvgIcon name='repo' size={20} color={colors.white} />}
            />
            {data.public_repos > 0 && (
                <Button
                    className={`py-[15px] px-[15px] w-full h-10 rounded-[10px] font-medium mt-5`}
                    variant="primary"
                    style={{ fontSize: size.paragraphMedium }}
                    icon={loading ? 'spinner' : ''}
                    disabled={loading}
                    iconPosition="left"
                    onClick={() => handleNavigate(data.login)}
                >
                    View repositories
                </Button>
            )}
        </div>
    );
};

export default User;