import About from "./component/layout/Aboutus";
import Banner from "./component/layout/banner";
import Contact from "./component/layout/Contact";
import Destination from "./component/layout/Destination";
import Faq from "./component/layout/Faq";
import Package from "./component/layout/Package";
import Testimonial from "./component/layout/Testimonial";

export default function Home() {
  return (
    <>
      <Banner />
      <About />
      <Destination />
      <Package />
      <Testimonial />
      <Faq />
      <Contact />
    </>
  );
}
