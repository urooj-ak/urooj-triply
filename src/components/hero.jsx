
import { FaLongArrowAltRight } from "react-icons/fa";

export const Hero=()=>{
return (
<main>
<div className="hero">
<div className="content">
<h1> Travel Beyond Border</h1>
<p> every journey begins with a single step.
discover the world,one country at a time.
</p>
<button className="slid-btn">
 start exploring<FaLongArrowAltRight />
</button>
</div>

    <img
     src="/images/effile.jpg"
    alt="wonders"
    className="banner-image"
    />


</div>


</main>
);
};