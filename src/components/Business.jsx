import { features } from "../constants";
import styles, { layout } from "../style";
import Button from "./Button";

// Individual feature card: icon + title + description in a horizontal row
const FeatureCard = ({ icon, title, content, index }) => (
  <div
    className={`flex flex-row p-6 rounded-[20px] ${index !== features.length - 1 ? "mb-6" : "mb-0"} feature-card`}
  >
    <div
      className={`w-[64px] h-[64px] rounded-full ${styles.flexCenter} bg-dimBlue`}
    >
      <img src={icon} alt="" aria-hidden="true" className="w-[50%] h-[50%] object-contain" />
    </div>
    <div className="flex-1 flex flex-col ml-3">
      <h3 className="font-poppins font-semibold text-white text-[18px] leading-[23px] mb-1">
        {title}
      </h3>
      <p className="font-poppins font-normal text-dimWhite text-[14px] xs:text-[16px] leading-[24px] xs:leading-[26px] mb-1">
        {content}
      </p>
    </div>
  </div>
);

// Business section: info + CTA on left, feature cards stacked on right
const Business = () => (
  <section id="features" className={layout.section}>
    <div className={layout.sectionInfo}>
      <h2 className={styles.heading2}>
        You do the business, <br className="sm:block hidden" /> we&apos;ll
        handle the money.
      </h2>
      <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
        With the right credit card, you can improve your financial life by
        building credit, earning rewards and saving money. Get started now.
      </p>
      <Button styles="mt-10" />
    </div>

    {/* Map through features array to render a card for each feature */}
    <div className={`${layout.sectionImg} flex-col`}>
      {features.map((feature, index) => (
        <FeatureCard key={feature.id} {...feature} index={index} />
      ))}
    </div>
  </section>
);

export default Business;
