import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search, Heart, ShoppingBag, Bell, Menu, X, Sparkles, ArrowRight,
  SlidersHorizontal, Star, Clock3, ShieldCheck, Plus, LayoutDashboard,
  Palette, UserRound, MessageCircle, Settings, LogOut, ChevronDown,
  CheckCircle2, ImagePlus, Send, Filter, CircleUserRound, Wallet,
  ClipboardList, Bookmark, Check, Upload, CalendarDays, BadgeCheck
} from 'lucide-react';
import './style.css';

const artists = [
  { id:1, name:'Mika Hoshino', handle:'@mikadraws', type:'Anime & character', price:45, rating:5.0, reviews:128, time:'5–7 days', img:'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', avatar:'https://i.pravatar.cc/100?img=47', tags:['Anime','Portrait'], featured:true },
  { id:2, name:'Noah Atelier', handle:'@noahatelier', type:'Digital painting', price:80, rating:4.9, reviews:86, time:'7–10 days', img:'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900', avatar:'https://i.pravatar.cc/100?img=12', tags:['Fantasy','Painting'] },
  { id:3, name:'Luna Park', handle:'@lunapark.art', type:'Cute illustrations', price:30, rating:5.0, reviews:214, time:'3–5 days', img:'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=900', avatar:'https://i.pravatar.cc/100?img=44', tags:['Cute','Emotes'] },
  { id:4, name:'Kai Studio', handle:'@kaistudio', type:'3D & concept art', price:120, rating:4.8, reviews:63, time:'10–14 days', img:'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=900', avatar:'https://i.pravatar.cc/100?img=14', tags:['3D','Concept'] },
  { id:5, name:'Elena Rose', handle:'@elenarose', type:'Watercolor style', price:55, rating:4.9, reviews:91, time:'5–8 days', img:'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=900', avatar:'https://i.pravatar.cc/100?img=49', tags:['Watercolor','Portrait'] },
  { id:6, name:'PixelWitch', handle:'@pixelwitch', type:'Pixel art', price:25, rating:4.9, reviews:176, time:'2–4 days', img:'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=900', avatar:'https://i.pravatar.cc/100?img=32', tags:['Pixel','Game art'] }
];
const initialOrders = [
  { id:'DA-1042', title:'Character portrait', artist:'Mika Hoshino', price:65, status:'In progress', date:'2026-12-08' },
  { id:'DA-1038', title:'Twitch emote pack', artist:'Luna Park', price:35, status:'Awaiting approval', date:'2026-12-05' }
];
const getSaved = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } };

function App() {
  const [page,setPage] = useState('Discover');
  const [search,setSearch] = useState('');
  const [category,setCategory] = useState('All');
  const [sort,setSort] = useState('Recommended');
  const [saved,setSaved] = useState(getSaved('da-saved',[]));
  const [orders,setOrders] = useState(getSaved('da-orders',initialOrders));
  const [user,setUser] = useState(getSaved('da-user',{name:'Laura',email:'laura@example.com',artist:false}));
  const [selected,setSelected] = useState(null);
  const [toast,setToast] = useState('');
  const [modal,setModal] = useState('');
  const [mobileNav,setMobileNav] = useState(false);
  const [form,setForm] = useState({title:'',style:'Anime',budget:'50',deadline:'7 days',description:''});
  const [profileTab,setProfileTab] = useState('Client profile');
  const [message,setMessage] = useState('');
  const [messages,setMessages] = useState(['Hi! Thanks for your interest. Tell me a little about your idea ✨']);

  const notify = (msg) => { setToast(msg); window.clearTimeout(window.__toastTimer); window.__toastTimer = window.setTimeout(()=>setToast(''),2600); };
  const go = (p) => { setPage(p); setSelected(null); setMobileNav(false); };
  const toggleSave = (id) => {
    const next = saved.includes(id) ? saved.filter(x=>x!==id) : [...saved,id];
    setSaved(next); localStorage.setItem('da-saved',JSON.stringify(next));
    notify(saved.includes(id) ? 'Removed from saved artists' : 'Artist saved to your collection');
  };
  const filtered = useMemo(() => {
    let list = artists.filter(a => (category==='All'||a.type.toLowerCase().includes(category.toLowerCase())||a.tags.some(t=>t.toLowerCase().includes(category.toLowerCase()))) &&
      (a.name+a.type+a.tags.join(' ')).toLowerCase().includes(search.toLowerCase()));
    if(sort==='Price: low to high') list=[...list].sort((a,b)=>a.price-b.price);
    if(sort==='Top rated') list=[...list].sort((a,b)=>b.rating-a.rating);
    return list;
  },[search,category,sort]);

  const createOrder = (e) => {
    e.preventDefault();
    if(!form.title.trim() || !form.description.trim()) { notify('Please complete the required fields'); return; }
    const order = {id:'DA-'+(1043+orders.length),title:form.title,artist:'Open for artists',price:Number(form.budget),status:'Open',date:new Date().toISOString().slice(0,10)};
    const next=[order,...orders]; setOrders(next); localStorage.setItem('da-orders',JSON.stringify(next));
    setModal(''); setForm({title:'',style:'Anime',budget:'50',deadline:'7 days',description:''}); go('My orders'); notify('Your commission has been published!');
  };
  const sendMessage = (e) => { e.preventDefault(); if(!message.trim())return; setMessages([...messages,message]); setMessage(''); };
  const nav = [
    {label:'Discover',icon:Sparkles},{label:'Artists',icon:Palette},{label:'My orders',icon:ClipboardList},
    {label:'Messages',icon:MessageCircle},{label:'Saved',icon:Heart}
  ];

  const Header = () => <header className="topbar">
    <button className="mobile-menu icon-btn" onClick={()=>setMobileNav(!mobileNav)}><Menu size={20}/></button>
    <button className="brand" onClick={()=>go('Discover')}><span className="brand-mark">c.</span><span>canvas<span className="brand-dot">.</span></span></button>
    <nav className="top-links"><button onClick={()=>go('Discover')}>Discover</button><button onClick={()=>go('Artists')}>Artists</button><button onClick={()=>go('My orders')}>Commissions</button></nav>
    <div className="top-actions">
      <button className="currency">EUR <ChevronDown size={13}/></button>
      <button className="icon-btn" onClick={()=>go('Saved')} aria-label="Saved"><Heart size={18}/></button>
      <button className="icon-btn" onClick={()=>go('Messages')} aria-label="Messages"><MessageCircle size={18}/></button>
      <button className="icon-btn notification" onClick={()=>notify('You are all caught up!')} aria-label="Notifications"><Bell size={18}/><i/></button>
      <button className="artist-cta" onClick={()=>{setProfileTab('Artist profile');go('Profile')}}>I'm an artist</button>
      <button className="signup" onClick={()=>setModal('signup')}>Sign up</button>
      <button className="user-chip" onClick={()=>go('Profile')}><img src="https://i.pravatar.cc/80?img=47"/><span>{user.name}</span><ChevronDown size={13}/></button>
    </div>
  </header>;

  const Sidebar = () => <aside className={`sidebar ${mobileNav?'open':''}`}>
    <div className="side-label">MENU</div>
    {nav.map(n=><button key={n.label} className={`side-link ${page===n.label?'active':''}`} onClick={()=>go(n.label)}><n.icon size={18}/>{n.label}{n.label==='My orders'&&<span className="side-count">{orders.length}</span>}</button>)}
    <div className="side-label side-gap">YOUR SPACE</div>
    <button className={`side-link ${page==='Profile'?'active':''}`} onClick={()=>go('Profile')}><UserRound size={18}/>My profile</button>
    <button className={`side-link ${page==='Settings'?'active':''}`} onClick={()=>go('Settings')}><Settings size={18}/>Settings</button>
    <div className="sidebar-bottom">
      <div className="help-card"><div className="help-icon"><Sparkles size={17}/></div><b>Bring your idea to life</b><p>Find the perfect artist for your next project.</p><button onClick={()=>setModal('commission')}>Start a commission <ArrowRight size={14}/></button></div>
      <div className="side-user"><img src="https://i.pravatar.cc/80?img=47"/><div><b>{user.name}</b><small>Client account</small></div><button onClick={()=>go('Profile')}><Settings size={16}/></button></div>
    </div>
  </aside>;

  const ArtistCard = ({artist}) => <article className="artist-card">
    <div className="art-image" onClick={()=>setSelected(artist)}><img src={artist.img} alt={artist.type}/><span className="available"><i/> OPEN</span><button className={`save-btn ${saved.includes(artist.id)?'saved':''}`} onClick={e=>{e.stopPropagation();toggleSave(artist.id)}}><Heart size={17} fill={saved.includes(artist.id)?'currentColor':'none'}/></button></div>
    <div className="artist-card-body">
      <div className="artist-info"><img src={artist.avatar}/><div><b>{artist.name}</b><small>{artist.handle}</small></div><span className="verified"><BadgeCheck size={14}/></span></div>
      <div className="artist-desc">{artist.type}</div>
      <div className="artist-card-foot"><span><Star size={14} fill="#f6bd55" color="#f6bd55"/> {artist.rating} <small>({artist.reviews})</small></span><b>from €{artist.price}</b></div>
    </div>
  </article>;

  const Discover = () => <div className="content">
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> THE CREATIVE MARKETPLACE</div><h1>Your ideas.<br/><em>Their creativity.</em></h1><p>Discover independent artists and commission one-of-a-kind artwork made just for you.</p>
        <div className="hero-buttons"><button className="primary-btn" onClick={()=>go('Artists')}>Explore artists <ArrowRight size={17}/></button><button className="text-btn" onClick={()=>setModal('commission')}>Post a commission</button></div>
        <div className="hero-stats"><div><b>380k+</b><small>Creative services</small></div><div><b>12k+</b><small>Verified artists</small></div><div><b>4.9/5</b><small>Average rating</small></div></div>
      </div>
      <div className="hero-art"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-note note-top"><Sparkles size={16}/> Made with passion</div><img className="hero-main-img" src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1000" alt="Digital artwork"/><div className="hero-float"><img src="https://i.pravatar.cc/80?img=44"/><div><b>Artists you’ll love</b><small>Discover your next favourite</small></div><span>✦</span></div><div className="hero-sticker">CREATE<br/>SOMETHING<br/><i>unique.</i></div></div>
    </section>
    <section className="category-row"><div><span className="section-kicker">EXPLORE BY STYLE</span><h2>Find your kind of art</h2></div><div className="categories">
      {['All','Anime','Portrait','Fantasy','Emotes','Pixel'].map((c,i)=><button key={c} className={category===c?'chosen':''} onClick={()=>{setCategory(c);go('Artists')}}><span>{['✦','♡','◉','✧','☻','▦'][i]}</span>{c}</button>)}
    </div></section>
    <section className="section-head"><div><span className="section-kicker">HANDPICKED FOR YOU</span><h2>Popular artists</h2><p>Meet talented creators ready to bring your vision to life.</p></div><button className="view-all" onClick={()=>go('Artists')}>View all artists <ArrowRight size={16}/></button></section>
    <div className="artist-grid">{artists.slice(0,4).map(a=><ArtistCard key={a.id} artist={a}/>)}</div>
    <section className="trust-strip"><div><ShieldCheck/><b>Verified creators</b><span>Real artists, reviewed profiles.</span></div><div><Wallet/><b>Secure commissions</b><span>Clear pricing and order details.</span></div><div><MessageCircle/><b>One place to connect</b><span>Keep every conversation together.</span></div></section>
  </div>;

  const Artists = () => <div className="content page-content">
    <div className="page-title-row"><div><span className="section-kicker">DISCOVER YOUR NEXT COLLABORATION</span><h1>Explore artists</h1><p>Find a creator whose style matches your imagination.</p></div><button className="primary-btn" onClick={()=>setModal('commission')}><Plus size={17}/> Post a commission</button></div>
    <div className="search-panel"><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search artists, styles, or services..."/><kbd>⌘ K</kbd></div><div className="filter-control"><SlidersHorizontal size={17}/><select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option><option>Anime</option><option>Portrait</option><option>Fantasy</option><option>Emotes</option><option>Pixel</option></select></div><select className="sort-select" value={sort} onChange={e=>setSort(e.target.value)}><option>Recommended</option><option>Top rated</option><option>Price: low to high</option></select></div>
    <div className="results-line"><span>{filtered.length} artists found</span><span><i className="green-dot"/> Accepting commissions</span></div>
    {filtered.length?<div className="artist-grid">{filtered.map(a=><ArtistCard key={a.id} artist={a}/>)}</div>:<div className="empty-state"><Search size={32}/><h3>No artists found</h3><p>Try another search or category.</p><button className="secondary-btn" onClick={()=>{setSearch('');setCategory('All')}}>Clear filters</button></div>}
  </div>;

  const Orders = () => <div className="content page-content"><div className="page-title-row"><div><span className="section-kicker">YOUR CREATIVE PROJECTS</span><h1>My orders</h1><p>Keep track of your commissions from start to finish.</p></div><button className="primary-btn" onClick={()=>setModal('commission')}><Plus size={17}/> New commission</button></div>
    <div className="order-summary"><div><small>ALL ORDERS</small><b>{orders.length}</b></div><div><small>IN PROGRESS</small><b>{orders.filter(o=>o.status==='In progress').length}</b></div><div><small>OPEN REQUESTS</small><b>{orders.filter(o=>o.status==='Open').length}</b></div><div><small>TOTAL VALUE</small><b>€{orders.reduce((s,o)=>s+Number(o.price),0)}</b></div></div>
    <div className="panel"><div className="panel-heading"><div><h3>Recent commissions</h3><p>Your latest order activity</p></div><button className="subtle-btn"><Filter size={15}/> Filter</button></div>
    {orders.length?orders.map(o=><div className="order-row" key={o.id}><div className="order-thumb"><Palette size={22}/></div><div className="order-main"><b>{o.title}</b><small>Order {o.id} · {o.artist}</small></div><span className={`status ${o.status==='In progress'?'progress':o.status==='Open'?'open-status':'waiting'}`}>{o.status}</span><b className="order-price">€{o.price}</b><button className="icon-btn" onClick={()=>notify('Order details: '+o.id)}><ArrowRight size={17}/></button></div>):<div className="empty-state"><ClipboardList size={32}/><h3>No orders yet</h3><p>Your commissions will appear here.</p><button className="primary-btn" onClick={()=>setModal('commission')}>Create first order</button></div>}</div>
  </div>;

  const Saved = () => <div className="content page-content"><div className="page-title-row"><div><span className="section-kicker">YOUR COLLECTION</span><h1>Saved artists</h1><p>Creators you want to work with later.</p></div></div>{artists.filter(a=>saved.includes(a.id)).length?<div className="artist-grid">{artists.filter(a=>saved.includes(a.id)).map(a=><ArtistCard key={a.id} artist={a}/>)}</div>:<div className="empty-state"><Heart size={32}/><h3>Your collection is waiting</h3><p>Save artists you love and find them here later.</p><button className="primary-btn" onClick={()=>go('Artists')}>Explore artists</button></div>}</div>;

  const Profile = () => <div className="content page-content"><div className="page-title-row"><div><span className="section-kicker">YOUR ACCOUNT</span><h1>My profile</h1><p>Manage your identity on Canvas.</p></div><button className="secondary-btn" onClick={()=>notify('Profile changes saved locally')}><Check size={16}/> Save changes</button></div>
    <div className="profile-layout"><div className="profile-card"><div className="profile-cover"/><img className="profile-avatar" src="https://i.pravatar.cc/120?img=47"/><h2>{user.name}</h2><p>{user.email}</p><span className="member-pill"><BadgeCheck size={14}/> Client account</span><div className="profile-stats"><div><b>{orders.length}</b><small>Orders</small></div><div><b>{saved.length}</b><small>Saved</small></div><div><b>0</b><small>Reviews</small></div></div></div>
    <div className="panel profile-settings"><div className="tabs"><button className={profileTab==='Client profile'?'tab-active':''} onClick={()=>setProfileTab('Client profile')}>Client profile</button><button className={profileTab==='Artist profile'?'tab-active':''} onClick={()=>setProfileTab('Artist profile')}>Artist profile</button></div>
      {profileTab==='Client profile'?<div className="form-grid"><label>Display name<input value={user.name} onChange={e=>setUser({...user,name:e.target.value})}/></label><label>Email address<input value={user.email} onChange={e=>setUser({...user,email:e.target.value})}/></label><label className="full">About you<textarea placeholder="Tell artists a little about yourself..."/></label><button className="primary-btn" onClick={()=>{localStorage.setItem('da-user',JSON.stringify(user));notify('Profile updated')}}>Save profile</button></div>:<div className="verification-box"><div className="verification-icon"><ShieldCheck size={25}/></div><h3>Become a verified artist</h3><p>Want to offer your creative services? Add your portfolio and social links. Our team will review your profile before activating artist features.</p><label>Portfolio or social media link<input placeholder="https://your-portfolio.com"/></label><label>Art style<select><option>Digital illustration</option><option>Anime & character art</option><option>3D modelling</option><option>Pixel art</option></select></label><button className="primary-btn" onClick={()=>notify('Verification request submitted for demo!')}>Request verification <ArrowRight size={16}/></button></div>}
    </div></div></div>;

  const Messages = () => <div className="content page-content"><div className="page-title-row"><div><span className="section-kicker">STAY CONNECTED</span><h1>Messages</h1><p>Keep your creative conversations in one place.</p></div></div><div className="chat-panel"><div className="chat-sidebar"><div className="chat-search"><Search size={16}/><input placeholder="Search conversations"/></div><div className="conversation active"><img src="https://i.pravatar.cc/80?img=44"/><div><b>Luna Park</b><small>Thanks for reaching out ✨</small></div><i/></div><div className="conversation"><img src="https://i.pravatar.cc/80?img=47"/><div><b>Canvas Support</b><small>Welcome to Canvas!</small></div></div></div><div className="chat-main"><div className="chat-top"><img src="https://i.pravatar.cc/80?img=44"/><div><b>Luna Park</b><small><i className="green-dot"/> Online</small></div></div><div className="chat-messages"><div className="chat-date">TODAY</div>{messages.map((m,i)=><div className={`bubble ${i===0?'received':'sent'}`} key={i}>{m}<small>{i===0?'10:42':'Just now'}</small></div>)}</div><form className="chat-compose" onSubmit={sendMessage}><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Write a message..."/><button className="primary-btn"><Send size={16}/></button></form></div></div></div>;

  const SettingsPage = () => <div className="content page-content"><div className="page-title-row"><div><span className="section-kicker">PREFERENCES</span><h1>Settings</h1><p>Manage your account preferences.</p></div></div><div className="panel settings-list"><div><div className="settings-icon"><UserRound/></div><div><b>Account information</b><small>Update your name and email address.</small></div><button onClick={()=>go('Profile')}>Edit <ArrowRight size={15}/></button></div><div><div className="settings-icon"><ShieldCheck/></div><div><b>Privacy & security</b><small>Account verification and security options.</small></div><button onClick={()=>notify('Security settings are part of the full product plan')}>Manage <ArrowRight size={15}/></button></div><div><div className="settings-icon"><Bell/></div><div><b>Notifications</b><small>Choose what updates you receive.</small></div><button onClick={()=>notify('Notification preferences saved')}>Manage <ArrowRight size={15}/></button></div><div><div className="settings-icon"><LogOut/></div><div><b>Sign out</b><small>End your current session.</small></div><button onClick={()=>{setUser({...user,name:'Guest'});notify('Signed out (demo)')}}>Sign out <ArrowRight size={15}/></button></div></div></div>;

  const Detail = () => selected && <div className="detail-overlay" onClick={()=>setSelected(null)}><div className="detail-modal" onClick={e=>e.stopPropagation()}><button className="close-btn" onClick={()=>setSelected(null)}><X/></button><img className="detail-cover" src={selected.img}/><div className="detail-body"><div className="detail-profile"><img src={selected.avatar}/><div><h2>{selected.name} <BadgeCheck size={17}/></h2><p>{selected.handle} · {selected.type}</p></div><span className="rating"><Star size={15} fill="#f6bd55" color="#f6bd55"/> {selected.rating} ({selected.reviews})</span></div><h3>About this artist</h3><p className="detail-description">I create unique artwork with a focus on detail, colour and storytelling. Every commission is a collaboration — let's make something wonderful together.</p><div className="detail-meta"><span><Clock3/> {selected.time}</span><span><ShieldCheck/> Verified artist</span></div><div className="detail-bottom"><div><small>STARTING AT</small><b>€{selected.price}</b></div><button className="primary-btn" onClick={()=>{setForm({...form,title:selected.type+' commission',budget:String(selected.price)});setSelected(null);setModal('commission')}}>Request a commission <ArrowRight size={16}/></button></div></div></div></div>;

  const Modal = () => modal && <div className="modal-backdrop" onClick={()=>setModal('')}><div className="modal-card" onClick={e=>e.stopPropagation()}><button className="close-btn" onClick={()=>setModal('')}><X/></button>{modal==='commission'?<><span className="section-kicker">LET'S MAKE SOMETHING</span><h2>Post a commission</h2><p className="modal-sub">Share your idea and let the right artists find you.</p><form className="commission-form" onSubmit={createOrder}><label>Commission title *<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Fantasy character portrait" required/></label><div className="form-two"><label>Art style<select value={form.style} onChange={e=>setForm({...form,style:e.target.value})}><option>Anime</option><option>Digital painting</option><option>Portrait</option><option>Pixel art</option><option>3D art</option></select></label><label>Budget (EUR)<input type="number" min="1" value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})}/></label></div><label>Desired deadline<select value={form.deadline} onChange={e=>setForm({...form,deadline:e.target.value})}><option>3 days</option><option>7 days</option><option>14 days</option><option>30 days</option><option>Flexible</option></select></label><label>Describe your idea *<textarea rows="4" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe what you would like the artist to create..." required/></label><div className="commission-note"><ShieldCheck size={17}/> Your request will be visible to artists. No payment is taken at this stage.</div><button className="primary-btn submit-btn">Publish commission <ArrowRight size={16}/></button></form></>:<><span className="section-kicker">WELCOME TO CANVAS</span><h2>Create your account</h2><p className="modal-sub">A single account for clients and artists.</p><form className="commission-form" onSubmit={e=>{e.preventDefault();localStorage.setItem('da-user',JSON.stringify(user));setModal('');notify('Welcome to Canvas!')}}><label>Your name<input value={user.name} onChange={e=>setUser({...user,name:e.target.value})}/></label><label>Email address<input value={user.email} onChange={e=>setUser({...user,email:e.target.value})}/></label><label>Password<input type="password" placeholder="At least 8 characters"/></label><button className="primary-btn submit-btn">Create account <ArrowRight size={16}/></button><small className="demo-note">Demo prototype: account details are stored in this browser only.</small></form></>}</div></div>;

  return <><Header/><div className="app-shell"><Sidebar/><main className="main-area">{page==='Discover'?<Discover/>:page==='Artists'?<Artists/>:page==='My orders'?<Orders/>:page==='Saved'?<Saved/>:page==='Profile'?<Profile/>:page==='Messages'?<Messages/>:<SettingsPage/>}<footer><span>© 2026 Canvas Marketplace</span><span>Made for human creativity <span className="footer-heart">♥</span></span><span>About · Help · Terms</span></footer></main></div>{selected&&<Detail/>}<Modal/>{toast&&<div className="toast"><CheckCircle2 size={18}/>{toast}</div>}</>;
}

createRoot(document.getElementById('root')).render(<App/>);
