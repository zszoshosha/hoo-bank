import { card } from "../assets";
import styles, { layout } from "../style";
import Button from "./Button";

// CardDeal section: info text on left, card image on right (stacks on mobile)
const CardDeal = () => (
  <section className={layout.section}>
    <div className={layout.sectionInfo}>
      <h2 className={styles.heading2}>
        Find a better card deal <br className="sm:block hidden" /> in few easy
        steps.
      </h2>
      <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
Compare card offers side by side — annual fees, cashback and credit
        limits — and apply in a few steps without visiting a branch.
      </p>
      <Button styles="mt-10" />
    </div>
    <div className={layout.sectionImg}>
      <img
        src={card}
        alt="HooBank credit card illustration"
        loading="lazy"
        decoding="async"
        className="w-[100%] h-[100%]"
      />
    </div>
  </section>
);

export default CardDeal;
