import { apple, bill, google } from "../assets";
import styles, { layout } from "../style";

// Billing section: reversed layout - image on left, info on right (stacks on mobile)
const Billing = () => (
  <section id="product" className={layout.sectionReverse}>
    {/* Image container with decorative gradient blurs */}
    <div className={layout.sectionImgReverse}>
      <img
        src={bill}
        alt="Mobile app showing billing and invoicing screens"
        loading="lazy"
        decoding="async"
        className="w-[100%] h-[100%] relative z-[5]"
      />
      <div className="absolute z-[3] -left-1/2 top-0 w-[50%] h-[50%] rounded-full white__gradient" />
      <div className="absolute z-[0] -left-1/2 bottom-0 w-[50%] h-[50%] rounded-full pink__gradient" />
    </div>

    <div className={layout.sectionInfo}>
      <h2 className={styles.heading2}>
        Easily control your <br className="sm:block hidden" /> billing &amp;
        invoicing.
      </h2>
      <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
Track every payment, invoice and subscription from one dashboard,
        with instant notifications whenever money moves in or out of your
        account.
      </p>

      {/* App store download buttons */}
      <div className="flex flex-row flex-wrap sm:mt-10 mt-6">
        <img
          src={apple}
          alt="Download on the App Store (demo badge)"
          loading="lazy"
          className="w-[128px] h-[42px] object-contain mr-5"
        />
        <img
          src={google}
          alt="Get it on Google Play (demo badge)"
          loading="lazy"
          className="w-[128px] h-[42px] object-contain "
        />
      </div>
    </div>
  </section>
);

export default Billing;
