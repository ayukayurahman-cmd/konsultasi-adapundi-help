import {contactConfig as c} from "../config/contact";
export default function InfoCard(){
return <article>
<h2>{c.aboutTitle}</h2>
<p>{c.aboutText}</p>
<p>{c.address}</p>
</article>
}