// Primary call-to-action, rendered as an anchor so it works with keyboard
// navigation and actually takes the visitor somewhere on the page.
const Button = ({ styles = "", href = "#features", children = "Get Started" }) => (
  <a
    href={href}
    className={`inline-block py-4 px-6 bg-blue-gradient font-poppins font-medium text-[18px] text-primary rounded-full
      hover:opacity-90 hover:scale-105 transition-all duration-300 ${styles}`}
  >
    {children}
  </a>
);

export default Button;
