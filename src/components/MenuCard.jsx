import {contactConfig as c} from "../config/contact";
export default function MenuCard(){
return <div className="menu">
{c.menuItems.map((m,i)=>
<a key={i} href={`https://wa.me/${c.whatsappNumber}?text=${encodeURIComponent(c.whatsappMessage)}`}>
{m.title}
</a>)}
</div>
}