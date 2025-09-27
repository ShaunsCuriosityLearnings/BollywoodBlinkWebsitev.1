import { useEffect, useRef } from "react";

const Ads = ({ type = "default", style = {}, preview = true }) => {
  const adRef = useRef(null);

  useEffect(() => {
    if (!preview) {
      try {
        if (window.adsbygoogle && adRef.current) {
          window.adsbygoogle.push({});
        }
      } catch (e) {
        console.error("Adsense error", e);
      }
    }
  }, [preview]);

  // 🎯 Config for each ad type
  const configs = {
    content1: {
      style: { display: "block", textAlign: "center", minHeight: "120px", ...style },
      "data-ad-format": "auto",
      "data-full-width-responsive": "true",
      "data-ad-slot": "6980069527",
    },
    content2: {
      style: { display: "block", textAlign: "center", minHeight: "120px", ...style },
      "data-ad-layout": "in-article",
      "data-ad-format": "fluid",
      "data-ad-slot": "8336602971",
    },
    homepageVert: {
      style: { display: "block", minHeight: "250px", ...style },
      "data-ad-format": "auto",
      "data-full-width-responsive": "true",
      "data-ad-slot": "5788947790",
    },
    homepageHori: {
      style: { display: "block", height: "50px", minHeight: "50px", ...style }, // reduced height
      "data-ad-format": "auto",
      "data-full-width-responsive": "true",
      "data-ad-slot": "3084276291",
    },
    multiplex1: {
      style: { display: "block", minHeight: "200px", ...style },
      "data-ad-format": "autorelaxed",
      "data-ad-slot": "3227746525",
    },
    multiplex2: {
      style: { display: "block", minHeight: "200px", ...style },
      "data-ad-format": "autorelaxed",
      "data-ad-slot": "6447423341",
    },
    inFeed: {
      style: { display: "block", minHeight: "150px", ...style },
      "data-ad-format": "fluid",
      "data-ad-layout-key": "-cb+8o-25-3m+ez",
      "data-ad-slot": "8578762661",
    },
  };

  const cfg = configs[type] || configs.content1;

  // 🟢 Preview mode (black box placeholder)
  // if (preview) {
  //   return (
  //     <div
  //       className="flex items-center justify-center text-white text-sm"
  //       style={{
  //         background: "black",
  //         width: "100%",
  //         minHeight: cfg.style.minHeight || "100px",
  //       }}
  //     >
  //       Ads Placed Here ({type})
  //     </div>
  //   );
  // }

  // 🟡 Live AdSense Code
  return (
    <ins
      className="adsbygoogle"
      style={cfg.style}
      data-ad-client="ca-pub-3883700794279870"
      data-ad-slot={cfg["data-ad-slot"]}
      data-ad-format={cfg["data-ad-format"]}
      data-ad-layout={cfg["data-ad-layout"]}
      data-ad-layout-key={cfg["data-ad-layout-key"]}
      data-full-width-responsive={cfg["data-full-width-responsive"]}
      ref={adRef}
    />
  );
};

export default Ads;
