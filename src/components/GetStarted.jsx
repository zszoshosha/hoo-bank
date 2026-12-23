import styles from "../style";
import { arrowUp } from "../assets";

// Circular "Get Started" link with bounce animation that pauses on hover
// (and is disabled entirely for reduced-motion users, see index.css).
const GetStarted = () => (
  <a
    href="#features"
    aria-label="Get started — jump to the features section"
    className={`${styles.flexCenter} w-[100px] h-[100px] ss:w-[140px] ss:h-[140px] rounded-full bg-blue-gradient p-[2px] cursor-pointer`}
  >
    <span
      className={`${styles.flexCenter} flex-col bg-black w-[100%] h-[100%] rounded-full animate-bounce hover:animate-none`}
    >
      <span className={`${styles.flexStart} flex-row`}>
        <span className="font-poppins font-medium text-[14px] ss:text-[18px] leading-[23px] mr-2">
          <span className="text-gradient">Get</span>
        </span>
        <img
          src={arrowUp}
          alt=""
          aria-hidden="true"
          className="w-[18px] h-[18px] ss:w-[23px] ss:h-[23px] object-contain"
        />
      </span>
      <span className="font-poppins font-medium text-[14px] ss:text-[18px] leading-[23px]">
        <span className="text-gradient">Started</span>
      </span>
    </span>
  </a>
);

export default GetStarted;
