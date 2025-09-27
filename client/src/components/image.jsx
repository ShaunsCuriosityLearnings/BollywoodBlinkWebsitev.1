import { Image as IKImage } from '@imagekit/react';

const CustomImage = ({ src, className, w, h, alt }) => {
  return (
    <IKImage 
      urlEndpoint="https://ik.imagekit.io/1gkh9obbc/BOLLYWOOD"
      src={src} // e.g. "blinklogo.png"
      className={className}
      loading="lazy"
      lqip={{ active: true, quality: 30 }}
      width={w}
      height={h}
      alt={alt}
      transformation={[
        {
          width: w,
          height: h,
        },
      ]}
    />
  );
};

export default CustomImage;
