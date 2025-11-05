import Badge from "../ui/badge";
import { colors } from "../../utils/colors";
import { size } from '../../utils/responsiveFonts'

const Repository = ({ data }) => {    
    return (
        <div className="flex justify-between flex-col items-start bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-200">
            <div className="mb-4">
                <div className="flex items-center gap-2">
                    <p style={{ fontSize: size.paragraph, color: colors.darkGrey }} className='font-bold w-full max-w-40 truncate'>
                        {data.name}
                    </p>
                    <Badge
                        text={data.stargazers_count === 1 ? "Starred" : "Star"}
                        size="sm"
                    />
                </div>
                <p style={{ fontSize: size.paragraphSmall, color: colors.darkGrey }} className='w-full max-w-40 truncate font-medium'>
                    {data.description}
                </p>
            </div>
            <Badge
                text={data.private === true ? "Private" : "Public"}
                variant="rating"
                size="md"
                className="bg-gradient-to-r from-indigo-900 to-red-900"
            />
        </div>
    );
};

export default Repository;