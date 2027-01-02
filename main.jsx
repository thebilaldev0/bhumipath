import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowUpRight, ArrowRight, ArrowLeft, MapPin, Download, Trees, House, Waves, Route, Menu, X} from 'lucide-react'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import './style.css'

const path=location.pathname
const visit='/contact?visit'
const features=[
 [Route,'NH-44','Highway frontage','road','The commercial frontage faces NH-44 in the Kanaganapalli–Daduluru area of Anantapur.'],
 [Trees,'50 Trees','Per plot','trees','Each plot has a planting plan for 45 mahogany trees and five fruit trees.'],
 [House,'4 Cottages','Boutique stays','cottage','Owners have priority access to four boutique cottages for family visits and weekend stays.'],
 [Waves,'Clubhouse','& swimming pool','pool','The planned clubhouse includes space for events and a pool for members.']
]
function Logo(){
 return <a className="logo" href="/"><svg viewBox="0 0 60 52" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 31a24 24 0 1 1 48 0M4 28q24-5 46 12M10 35q17-2 32 10M17 42l15 6M30 31q11-6 26-6M40 35l13-3"/><path fill="currentColor" d="M19 24a11 11 0 0 1 22-2L30 26Z"/></svg>Bhumipath</a>
}
function Header(){
 const [open,set]=useState(false)
 return <header>
 <Logo/>
 <nav className={open?'open':''}>{[['/','Home'],['/estate','The Estate'],['/contact','Contact Us']].map(([url,title])=><a key={url} aria-current={path===url?'page':undefined} href={url}>{title}</a>)}</nav>
 <a className="book" href={visit}>Book a Site Visit <ArrowUpRight size={18}/></a>
 <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>set(!open)}>{open?<X/>:<Menu/>}</button>
 </header>
}
const slides=[['land','Land Today.','Legacy Tomorrow.','Discover premium farmland and commercial plots along NH-44 in Anantapur, Andhra Pradesh.'],['cottage','Stay awhile.','Feel at home.','Spend a weekend with family in one of four boutique cottages at the estate.'],['trees','Put down roots.','Grow a legacy.','Each plot pairs 45 mahogany trees with five fruit trees for a greener estate.']]
function Home(){
 const [i,set]=useState(0)
 const [photo,title,accent,copy]=slides[i]
 return <>
 <section className="hero" style={{backgroundImage:'url(/'+photo+'.webp)'}}>
 <div className="intro" aria-live="polite">
 <div className="label"><MapPin size={17}/> Anantapur, Andhra Pradesh</div>
 <h1>{title}<br/><em>{accent}</em></h1>
 <p>{copy}</p>
 <div className="actions"><a className="cta" href="/estate">Explore the Estate <ArrowRight size={19}/></a>
 <a href="/Bhumipath.pdf" download><Download size={18}/>Download Brochure</a></div>
 </div>
 <div className="controls"><div className="counter">0{i+1}<span><b style={{width:(i+1)*100/3+'%'}}/></span>03</div>
 <button aria-label="Previous slide" onClick={()=>set((i+2)%3)}><ArrowLeft/></button><button aria-label="Next slide" onClick={()=>set((i+1)%3)}><ArrowRight/></button></div>
 </section>
 <section className="stats">{features.map(([Icon,title,caption])=><div key={title}><Icon/><div><strong>{title}</strong>{caption}</div></div>)}</section>
 <Estate summary/>
 <section className="feature" id="community">
 <img loading="lazy" src="/temple.webp" alt="Temple in the estate grounds"/>
 <div>
 <div className="label">Life at Bhumipath</div>
 <h2>A place to <em>gather.</em></h2>
 <p>The estate plan brings a temple, a park and a children’s play area together at the heart of the community.</p>
 <details open><summary>Estate Club membership</summary>
 <p>Each plot includes lifetime membership for owners. The club plans to host cultural evenings and festive celebrations throughout the year.</p></details>
 <details><summary>Weddings and private events</summary>
 <p>The planned clubhouse and grounds will offer space for family milestones, weddings and team retreats.</p></details>
 <details><summary>Roads and landscaping</summary>
 <p>The layout includes Silver Sand roads, solar streetlights and landscaping designed to conserve water.</p></details>
 </div>
 </section>
 <section className="feature" id="location">
 <img loading="lazy" src="/road.webp" alt="Road along the estate’s commercial frontage"/>
 <div>
 <div className="label"><MapPin size={17}/> Getting here</div>
 <h2>Along <em>NH-44.</em></h2>
 <p>Find Bhumipath in the Kanaganapalli–Daduluru area of Anantapur, on the highway between Bengaluru and Hyderabad.</p>
 <dl aria-label="Approximate distances from the estate">
 <div><dt>Kia industrial area</dt><dd>27 km</dd></div>
 <div><dt>Proposed Anantapur Airport</dt><dd>30 km</dd></div>
 <div><dt>Bengaluru International Airport</dt><dd>135 km</dd></div>
 </dl>
 <small>Approximate distances from the estate.</small>
 <a className="cta" href={visit}>Book a Site Visit <ArrowRight size={19}/></a>
 </div>
 </section>
 </>
}
function Estate({summary}){
 return <section className="estate"><div className="label">The Bhumipath Estate</div>
 <h1>Own the land. <em>Live the life.</em></h1>
 <div className="grid">{features.slice(summary?1:0).map(([,title,caption,img,copy])=><article key={img}><img src={'/'+img+'.webp'} alt={caption}/><h2>{title} {img==='road'&&caption}</h2><p>{copy}</p></article>)}</div>
 <a className="cta" href={summary?'/estate':visit}>{summary?'View the Estate':'Book a Site Visit'} <ArrowRight/></a></section>
}
function Contact(){
 const [status,set]=useState('')
 const [busy,setBusy]=useState(false)
 async function submit(e){
  e.preventDefault()
  const form=e.currentTarget
  const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
  if(!url||!key)return set('Online enquiries are not connected yet. Your message has not been sent.')
  setBusy(true)
  try{
   const result=await fetch(url+'/rest/v1/enquiries',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))})
   if(result.status!==201)throw Error()
   set('Thank you. Your enquiry has been received.')
   form.reset()
  }catch{set('We could not confirm delivery. Please try again later.')}
  finally{setBusy(false)}
 }
 return <section className="contact"><div><div className="label">Contact Us</div><h1>Get in <em>touch.</em></h1><p>Ask about available plots or arrange a guided visit to the estate.</p><a href="/estate"><MapPin size={18}/> NH-44, Anantapur, Andhra Pradesh</a></div>
 <form onSubmit={submit}>
 <label>Full name<input required name="name" pattern=".*\S.*" maxLength={100} autoComplete="name"/></label>
 <label>Email address<input required name="email" type="email" autoComplete="email"/></label>
 <label>Phone number (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={25}/></label>
 <label>Message<textarea required name="message" rows={4} maxLength={2000} defaultValue={location.search==='?visit'?'I’d like to book a site visit. Please share available dates.':''}/></label>
 <button className="cta" disabled={busy}>{busy?'Sending…':'Send Enquiry'} <ArrowRight/></button>
 <div role="status">{status}</div></form></section>
}
function Footer(){
 return <footer>
 <div><Logo/><p>Land Today. Legacy Tomorrow.</p></div>
 <div><h2 className="label">Explore</h2>
 <a href="/">Home</a>
 <a href="/estate">The Estate</a>
 <a href="/#community">Life at Bhumipath</a>
 <a href="/#location">Location</a>
 <a href="/Bhumipath.pdf" download>Download Brochure <Download size={16}/></a>
 </div>
 <div><h2 className="label">Get in touch</h2>
 <address>NH-44, Kanaganapalli–Daduluru<br/>Anantapur, Andhra Pradesh, India</address>
 <a href="tel:+919999999999">+91 99999 99999</a>
 <a href="mailto:hello@bhumipath.com">hello@bhumipath.com</a>
 <a href="/contact">Contact Us <ArrowUpRight size={16}/></a>
 <a href={visit}>Book a Site Visit <ArrowUpRight size={16}/></a>
 </div>
 <small>© {new Date().getFullYear()} Bhumipath LLP</small>
 </footer>
}
createRoot(document.getElementById('root')).render(<div className={path==='/'?'home':''}><Header/><main>{path==='/contact'?<Contact/>:path==='/estate'?<Estate/>:<Home/>}</main><Footer/></div>)
