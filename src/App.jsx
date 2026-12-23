import styles from "./style";
import {
  Billing,
  Business,
  CardDeal,
  Clients,
  CTA,
  Footer,
  Navbar,
  Stats,
  Testimonials,
  Hero,
} from "./components";

// Root layout: three vertical sections - navbar, hero, and main content
const App = () => (
  <div className="bg-primary w-full overflow-x-clip">
    {/* Navbar wrapper with consistent horizontal padding and centered content */}
    <header className={`${styles.paddingX} ${styles.flexCenter} sticky top-0 z-50 bg-primary/85 backdrop-blur-md`}>
      <div className={`${styles.boxWidth}`}>
        <Navbar />
      </div>
    </header>

    <main>
    {/* Hero section spans full width with top-aligned content */}
    <div className={`bg-primary ${styles.flexStart}`}>
      <div className={`${styles.boxWidth}`}>
        <Hero />
      </div>
    </div>

    {/* Main content: all remaining sections stacked vertically within max-width container */}
    <div className={`bg-primary ${styles.paddingX} ${styles.flexStart}`}>
      <div className={`${styles.boxWidth}`}>
        <Stats />
        <Business />
        <Billing />
        <CardDeal />
        <Testimonials />
        <Clients />
        <CTA />
      </div>
    </div>
    </main>
    <div className={`bg-primary ${styles.paddingX} ${styles.flexStart}`}>
      <div className={`${styles.boxWidth}`}>
        <Footer />
      </div>
    </div>
  </div>
);

export default App;
