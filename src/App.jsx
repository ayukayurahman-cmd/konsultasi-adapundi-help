import {contactConfig as c} from "./config/contact";
import LogoMark from "./components/LogoMark";
import MenuCard from "./components/MenuCard";
import InfoCard from "./components/InfoCard";

export default function App(){
return <main className="page">
<section className="card">
<LogoMark/>
<h1>{c.pageTitle}</h1>
<p>{c.pageSubtitle}</p>
<div className="grid">
<MenuCard/>
<InfoCard/>
</div>
<a className="wa" href={`https://wa.me/${c.whatsappNumber}?text=${encodeURIComponent(c.whatsappMessage)}`}>
WhatsApp {c.displayPhone}
</a>
</section>
</main>
}