import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import blank from '../../assets/images/black.jpg'

const LazyImage = ({ src, alt = "image" }) => {
    return (
        <LazyLoadImage
            alt={alt}
            src={src}
            placeholderSrc={blank}
            effect="blur"
            width="100%"
            style={{height:'150px'}}
            className="rounded-lg object-cover"
        />
    );
};

export default LazyImage;
