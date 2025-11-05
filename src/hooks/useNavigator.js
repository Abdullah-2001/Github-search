import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

const useNavigator = () => {

    const navigate = useNavigate();
    const goTo = useCallback((path, options = {}) => navigate(path, options), [navigate]);
    const goHome = useCallback(() => navigate("/"), [navigate]);
    const goBack = useCallback(() => navigate(-1), [navigate]);
    const goToRepositories = useCallback((username) => navigate(`/repositories/${username}`), [navigate]);
    
    return {
        navigate,
        goTo,
        goHome,
        goBack,
        goToRepositories
    };

};

export default useNavigator;