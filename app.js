const contactSection=()=>`<section class="section contact-section" id="contact" aria-labelledby="contact-heading"><div class="wrap"><div class="contact-card"><div><div class="eyebrow">LET’S TALK ABOUT YOUR DETAIL</div><h2 id="contact-heading">Questions or a change of plans?</h2><p>Call or text <a href="tel:+19139059935">(913) 905-9935</a> for questions, a vehicle quote, cancellations, or rescheduling.</p><p>If I don’t answer, please leave a message.</p></div><div class="contact-actions"><a class="btn" href="tel:+19139059935">Call (913) 905-9935</a><a class="btn secondary" href="sms:+19139059935">Send a Text →</a></div></div></div></section>`;
const resultsGallery=()=>`<section class="section results-section" id="results" aria-labelledby="results-heading"><div class="wrap"><div class="section-head"><div class="eyebrow">OUR WORK</div><h2 id="results-heading">Real work. Real results.</h2><p>See the difference a detail makes, from the rear seats and center console to the wheels.</p></div><div class="results-grid"><figure class="result-photo"><a href="assets/acura-interior-before.jpg" target="_blank" rel="noopener" aria-label="View rear seating area before cleaning"><img src="assets/acura-interior-before.jpg" width="1179" height="1824" alt="Acura rear seating area before detailing, with dirt and scuffs on the seat back and door sill" loading="lazy" decoding="async"><span class="result-label">Before</span></a><figcaption>Rear seating area before cleaning</figcaption></figure><figure class="result-photo"><a href="assets/acura-interior-after.jpg" target="_blank" rel="noopener" aria-label="View rear seating area after cleaning"><img src="assets/acura-interior-after.jpg" width="1179" height="1849" alt="Acura rear seating area after detailing, showing cleaned leather surfaces, carpet and door sill" loading="lazy" decoding="async"><span class="result-label after">After</span></a><figcaption>Rear seating area after cleaning</figcaption></figure><figure class="result-photo"><a href="assets/acura-console-after.jpg" target="_blank" rel="noopener" aria-label="View center console after detailing"><img src="assets/acura-console-after.jpg" width="709" height="1536" alt="Detailed Acura center console, cupholders and beige front seats" loading="lazy" decoding="async"><span class="result-label after">The finish</span></a><figcaption>Center console after detailing</figcaption></figure></div>
<div class="results-grid results-pair" role="group" aria-label="Center console before and after">
  <figure class="result-photo">
    <a href="assets/results-console-before.jpg" target="_blank" rel="noopener" aria-label="Open full photo of the center console before detailing">
      <img src="assets/results-console-before.jpg" width="872" height="1536" alt="Dust, crumbs, and residue around the shifter and inside the cup holders" loading="lazy" decoding="async">
      <span class="result-label">Before</span>
    </a>
    <figcaption>Cup holders and trim before cleaning</figcaption>
  </figure>
  <figure class="result-photo">
    <a href="assets/results-console-after.webp" target="_blank" rel="noopener" aria-label="Open full photo of the center console after detailing">
      <img src="assets/results-console-after.webp" width="900" height="1588" alt="Clean cup holders and glossy center console trim after an interior detail" loading="lazy" decoding="async">
      <span class="result-label after">After</span>
    </a>
    <figcaption>Cup holders and trim after cleaning</figcaption>
  </figure>
</div>

<div class="results-grid results-pair" role="group" aria-label="Wheel before and after">
  <figure class="result-photo">
    <a href="assets/results-wheel-before.jpg" target="_blank" rel="noopener" aria-label="Open full photo of the wheel before detailing">
      <img src="assets/results-wheel-before.jpg" width="512" height="910" alt="Silver Acura wheel with brake dust and road grime on the rim" loading="lazy" decoding="async">
      <span class="result-label">Before</span>
    </a>
    <figcaption>Wheel before cleaning</figcaption>
  </figure>
  <figure class="result-photo">
    <a href="assets/results-wheel-after.jpg" target="_blank" rel="noopener" aria-label="Open full photo of the wheel after detailing">
      <img src="assets/results-wheel-after.jpg" width="512" height="910" alt="Silver Acura wheel and tire after cleaning" loading="lazy" decoding="async">
      <span class="result-label after">After</span>
    </a>
    <figcaption>Wheel after cleaning</figcaption>
  </figure>
</div>
<div class="results-action"><a class="btn" href="booking.html?package=interior">Book Your Interior Detail →</a></div></div></section>`;
const A='assets/';const packages=[{id:'interior',name:'Midwest Cabin Refresh',kind:'Interior Detail',img:'interior.jpg',prices:[159,179,199],duration:'2–2.5 hours',features:["Complete Interior & Crevice Vacuuming","Deep Carpet & Floor Mat Cleaning with P&S Carpet Bomber","Professional Interior Surface Cleaning","Detailed Door Panels, Dashboard & Center Console","Interior Glass & Mirror Cleaning","Precision Air Vent & Tight-Space Detailing","Optional Pet Hair Removal Add-On"]},{id:'exterior',name:'Midwest Fresh Finish',kind:'Exterior Detail',img:'exterior-detail.jpg',prices:[89,109,129],duration:'1.5 hours',features:["Premium Foam Bath & Hand Wash","Deep Wheel & Tire Cleaning","Professional Tire Conditioning","Hydrophobic Paint Protection","Streak-Free Exterior Glass Cleaning"]},{id:'complete',name:'Midwest Full Reset',kind:'Complete Detail',img:'midwest-full-reset.jpg',prices:[229,259,299],duration:'2.5–3.5 hours',features:['Everything in the interior detail','Everything in the exterior detail','Deep clean carpets and mats','Extended interior detailing','Long-lasting paint protection topper']},{id:'maintenance',name:'Midwest Keep It Clean',kind:'Winter Interior Membership',img:'maintenance-bucket.jpg',prices:[129,129,null],duration:'By arrangement',features:['One interior upkeep visit per month during winter','Priority scheduling','Available after a Cabin Refresh']}];const addOns=[
{id:'stain',name:'Heavy Stain Removal',price:40,services:['interior','complete'],description:'Extra attention for stubborn interior stains.'}
];
const eligibleAddOns=()=>addOns.filter(a=>a.services.includes(booking.pack));
const selectedAddOns=()=>eligibleAddOns().filter(a=>booking.addOns.includes(a.id));
const estimateTotal=(p,tier)=>p.prices[tier]+selectedAddOns().reduce((total,a)=>total+a.price,0);
const addOnChoices=()=>eligibleAddOns().length?`<fieldset class="addon-options"><legend>Make it yours</legend><p class="muted">Optional extras, included in your estimate as you choose.</p><div class="addon-options-grid">${eligibleAddOns().map(a=>`<label class="addon-choice"><input type="checkbox" ${booking.addOns.includes(a.id)?'checked':''} onchange="toggleAddOn('${a.id}',this.checked)"><span><strong>${a.name}</strong><small>${a.description}</small></span><b>+$${a.price}</b></label>`).join('')}</div></fieldset>`:'';
function toggleAddOn(id,checked){clearSquareChoice();if(!eligibleAddOns().some(a=>a.id===id))return;booking.addOns=booking.addOns.filter(x=>x!==id);if(checked)booking.addOns.push(id);updateVehicleQuote()}
function pruneAddOns(){booking.addOns=booking.addOns.filter(id=>eligibleAddOns().some(a=>a.id===id))}
const page=document.body.dataset.page;const nav=[['index.html','Home','index'],['services.html','Services','services'],['booking.html','Booking','booking'],['about.html','About','about'],['#contact','Contact','contact']];const header=()=>`<header class="site-header"><div class="wrap header-inner"><a href="index.html" aria-label="Midwest Mobile Detailing home"><img class="logo" src="${A}logo.jpg" alt="Midwest Mobile Detailing"></a><nav class="nav-links" id="nav-links">${nav.map(n=>`<a class="${page===n[2]?'active':''}" href="${n[0]}" onclick="document.getElementById('nav-links').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false')">${n[1]}</a>`).join('')}</nav><a href="booking.html" class="btn small header-book">Book Now →</a><button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" onclick="this.setAttribute('aria-expanded',String(document.getElementById('nav-links').classList.toggle('open')))">☰</button></div></header>`;const foot=()=>`${contactSection()}<footer><div class="wrap"><span>© ${new Date().getFullYear()} Midwest Mobile Detailing · Johnson County, Kansas</span><span>Locally owned · Water and power access required · <a href="booking.html">Request a detail →</a></span><nav class="footer-legal" aria-label="Legal"><a href="/detailing-guides">Detailing Guides</a><a href="/service-area">Service Area</a><a href="/terms">Terms of Service</a><a href="/privacy">Privacy Policy</a></nav></div></footer>`;const banner=(title,subtitle)=>`<section class="page-banner"><h1>${title}</h1><p>${subtitle}</p></section>`;const benefits=()=>`<div class="benefits"><div class="benefit"><span class="ico">♧</span><div><strong>Mobile Service</strong><span>We come to you</span></div></div><div class="benefit"><span class="ico">◇</span><div><strong>Premium Results</strong><span>Inside & out</span></div></div><div class="benefit"><span class="ico">▦</span><div><strong>Easy Booking</strong><span>Request in minutes</span></div></div></div>`;const serviceCards=()=>`<section class="orange-section"><div class="wrap"><div class="section-head"><div class="eyebrow">OUR SERVICES</div><h2>Detailing Packages<br>Built for the Midwest</h2><p>Choose the package that fits your vehicle and your needs.</p></div><div class="service-grid">${packages.map(p=>`<article class="service-card"><img src="${A+p.img}" alt="${p.kind}" loading="lazy"><h3>${p.name}</h3><p class="sub">${p.kind}</p><div class="from">${p.id==='maintenance'?'After a Cabin Refresh':'Starting at'}</div><div class="price">$${p.prices[0]}${p.id==='maintenance'?'<small style="font-size:13px">/mo</small>':''}</div><a class="btn" href="services.html#${p.id}">View Details</a></article>`).join('')}</div></div></section>`;const quizTeaser=()=>`<div class="wrap"><div class="quiz-teaser"><img src="${A}interior.jpg" alt="Clean vehicle interior"><div class="copy"><div class="eyebrow" style="color:var(--orange)">NOT SURE WHAT YOU NEED?</div><h3>Take Our Quick Quiz</h3><p>Answer a few questions and we'll recommend the perfect Midwest package for your vehicle.</p><button class="btn" onclick="openQuiz()">Start Quiz →</button></div></div></div>`;const area=()=>`<section class="area-band"><div class="wrap"><div class="area-card"><div class="pin">📍</div><div><div class="eyebrow" style="color:var(--orange)">SERVICE AREA</div><h2>Johnson County</h2><p>Professional mobile detailing throughout Johnson County, Kansas.</p></div></div></div></section>`;const home=()=>`<section class="hero"><div class="wrap hero-content"><div class="eyebrow">SERVING JOHNSON COUNTY</div><h1>A Cleaner Car<br>Brings a <em>Brighter<br>Day.</em></h1><p>Professional mobile detailing across Johnson County. Premium results, right at your home.</p><a class="btn" href="booking.html">Book Your Detail →</a></div></section>${quizTeaser()}${serviceCards()}${resultsGallery()}<section class="dark-strip"><div class="wrap"><h2>Premium Detailing.<br>Right to Your Driveway.</h2><a class="btn" href="booking.html">Book Now →</a></div></section>${area()}${faq()}`;const detail=()=>`${banner('Detailing Packages','Four packages. Built for any vehicle. Professional results, brought to you.')}<section class="section"><div class="wrap detail-list">${packages.map(p=>`<article class="detail-card" id="${p.id}"><img src="${A+p.img}" alt="${p.kind}"><div class="detail-info"><h2>${p.name.replace(' ','<br>')}</h2><div class="sub">${p.kind.toUpperCase()}</div><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul></div><div class="detail-prices"><div><span class="size">${p.id==='maintenance'?'AFTER A CABIN REFRESH':'STARTING AT'}</span><strong>${p.id==='maintenance'?`$${p.prices[0]}/month`:`$${p.prices[0]}`}</strong></div>${p.id==='maintenance'?'<span class="maintenance-restriction">One interior upkeep visit per month during winter.</span>':`<a class="btn" href="booking.html?package=${p.id}">Book Now →</a>`}</div></article>`).join('')}<div class="soft-box"><h3>Not sure which package is right for you?</h3><p>Take our quick quiz and get a personalized recommendation.</p><button class="btn" onclick="openQuiz()">Start the Quiz →</button></div></div></section><section class="addon-banner"><div class="wrap"><div class="eyebrow">ADDITIONAL SERVICES</div><h2>Make it yours.</h2><div class="service-addons">${addOns.map(a=>`<div class="service-addon"><div><h3>${a.name}</h3><strong>+$${a.price}</strong></div><p>${a.description}</p><small>${a.services.map(id=>packages.find(p=>p.id===id).kind).join(' + ')}</small><a href="booking.html?package=${a.services[0]}">Customize your detail →</a></div>`).join('')}<div class="addon-pill">🐾 Heavy pet hair removal · Price determined after inspection</div></div></div></section>${area()}${faq()}`;const faq=()=>`<section class="section"><div class="wrap"><h2 style="font:800 40px 'Barlow Condensed',Impact,sans-serif;text-transform:uppercase;margin:0 0 18px">Frequently Asked Questions</h2><div class="faq"><details><summary>Do I need to provide water and electricity?</summary><p>Yes. We ask customers to provide access to an outdoor water hookup and a standard electrical outlet at the service location.</p></details><details><summary>When do I pay?</summary><p>Payment is due after the detail is complete. No online payment is required when requesting an appointment.</p></details><details><summary>Is my appointment confirmed when I request it?</summary><p>You can book online using our live calendar. After submitting, check the result on screen: “Appointment Booked” means your appointment is confirmed; “Appointment Requested” means it is awaiting approval. We’ll text the mobile number you provide if we need to confirm details or update your appointment.</p></details><details><summary>Can you remove pet hair?</summary><p>Yes, heavy pet hair removal is available as an add-on. Price is determined after inspecting your vehicle.</p></details><details><summary>What if my appointment changes or the weather causes a delay?</summary><p>If weather, an earlier appointment, or an unexpected issue delays your arrival window or means we need to cancel or reschedule, we’ll text the mobile number you provide. Please use a number where we can reach you on the day of your detail.</p></details><details><summary>How do I cancel or reschedule?</summary><p>If your plans change, <a href="tel:+19139059935">call (913) 905-9935</a> or <a href="sms:+19139059935">send a text</a> as soon as possible so we can help cancel or move your appointment. If I don’t answer, please leave a message.</p></details><details><summary>Which areas do you serve?</summary><p>Johnson County, Kansas.</p></details></div></div></section>`;const about=()=>`${banner('About Midwest Mobile Detailing','Local detailing. Quality work. A business built on care.')}<section class="section"><div class="wrap about-grid"><div><div class="eyebrow" style="color:var(--orange)">ABOUT MIDWEST MOBILE DETAILING</div><h2>Made for the Midwest.<br>Built on hard work.</h2><p>Midwest Mobile Detailing was built on a simple idea — high-quality detailing, right at your home. Serving Johnson County, Kansas, we bring our services to your driveway with professional interior and exterior detailing.</p><p>As a young, local business owner, I take pride in delivering a great experience, attention to detail, and results that speak for themselves.</p><a class="btn" href="booking.html">Book Your Detail →</a></div><img src="${A}bucket-clean.png" alt="White Midwest Mobile Detailing bucket with orange microfiber towel" loading="eager" decoding="async"></div></section>${benefits()}${area()}${faq()}`;let booking={step:0,pack:new URLSearchParams(location.search).get('package')||'',size:null,vehicle:'',week:0,pet:false,addOns:[],date:'',time:'',name:'',phone:'',address:'',referral:''};if(booking.pack==='maintenance')booking.pack='';
const steps=[
 {label:'Service', description:'Choose a detail', icon:'M12 2l1.9 5.1L19 9l-5.1 1.9L12 16l-1.9-5.1L5 9l5.1-1.9L12 2ZM5 14v6m-3-3h6m13-5v6m-3-3h6'},
 {label:'Vehicle', description:'Instant estimate', icon:'M4 15v4m16-4v4M3 15V11l2.5-5h13L21 11v4H3Zm0-4h18M7 13h1m8 0h1'},
 {label:'Date & Time', description:'Pick an arrival window', icon:'M4 5h16v15H4zM4 9h16M8 3v4m8-4v4m-4 5v3l2 1'},
 {label:'Details', description:'Contact information', icon:'M8 5H5v16h14V5h-3M9 3h6v4H9zM8 11h8m-8 4h8'}
];
const bookingProgress=()=>steps.map(({label,description,icon})=>`
 <div class="progress-item">
  <b class="progress-marker" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="${icon}"/></svg></b>
  <strong>${label}</strong>
  <span>${description}</span>
 </div>`).join('');
function updateBookingProgress(){
 document.querySelectorAll('.booking-progress .progress-item').forEach((item,i)=>{
  item.classList.toggle('active',booking.step===i);
  item.classList.toggle('done',booking.step>i);
  if(booking.step===i)item.setAttribute('aria-current','step');
  else item.removeAttribute('aria-current');
 });
}
const winterClaim=new URLSearchParams(location.search).get('offer');
let bookingPolicy;
const winterFlow=()=>Boolean(winterClaim&&booking.pack==='interior');
const winterDiscount=()=>liveBooking.selected?.discount||0;
const referralAllowed=()=>['interior','complete'].includes(booking.pack)&&!winterDiscount();
const referralField=()=>referralAllowed()?`<label class="field full">Referred by (optional)
 <input id="booking-referral" maxlength="100" value="${escapeHtml(booking.referral)}" oninput="booking.referral=this.value">
 <small>New customers only. Enter the name of the customer who referred you. We’ll review it and let you know if you qualify. If approved, we’ll take $20 off when you pay after the detail.</small>
 </label>`:'';
const bookingPage=()=>`${banner('Book Your Detail',winterClaim?'Winter Weekday Special · $20 off an eligible Cabin Refresh.':'Premium detailing, brought to you. Request an appointment below.')}<section class="section"><div class="wrap"><div class="booking-shell"><div class="booking-progress">${bookingProgress()}</div><div id="booking-panel" class="booking-panel"></div></div></div></section><section class="dark-strip"><div class="wrap"><h2>Professional Detailing.<br>Right to Your Driveway.</h2></div></section>${area()}`;function drawBooking(){const e=document.getElementById('booking-panel');if(!e)return;updateBookingProgress();let p=packages.find(x=>x.id===booking.pack);if(booking.step===0)e.innerHTML=`<h2>Select a Package</h2><div class="package-choices">${packages.filter(x=>x.id!=='maintenance').map(x=>`<button class="package-choice ${booking.pack===x.id?'selected':''}" aria-pressed="${booking.pack===x.id}" onclick="choosePack('${x.id}')"><img src="${A+x.img}" alt=""><strong>${x.name}</strong><small>${x.kind}</small></button>`).join('')}</div><div class="actions"><span></span><button class="btn" ${booking.pack?'':'disabled'} onclick="nextBooking()">Next Step →</button></div>`;if(booking.step===1)e.innerHTML=`<h2>What do you drive?</h2><p class="muted">Enter the year, make and model (for example, 2020 Honda Civic). We'll estimate the price based on vehicle size.</p><label class="field">Your vehicle<input id="vehicle-input" autocomplete="off" placeholder="e.g. 2020 Honda Civic" value="${escapeHtml(booking.vehicle)}" oninput="onVehicleInput(this.value)" onkeydown="vehicleKeydown(event)" role="combobox" aria-autocomplete="list" aria-controls="vehicle-suggestions" aria-expanded="false"><div id="vehicle-suggestions" class="vehicle-suggestions" role="listbox"></div></label><div id="vehicle-quote" class="vehicle-quote" aria-live="polite"></div><div class="actions"><button class="btn secondary" onclick="prevBooking()">← Back</button><button id="vehicle-next" class="btn" disabled onclick="nextBooking()">Choose Date →</button></div>`;if(booking.step===1){updateVehicleQuote();renderSuggestions()}if(booking.step===2)drawLiveDates();if(booking.step===3)e.innerHTML=`<h2>Your Details</h2><div class="booking-summary"><strong>${p.name} · ${booking.size===null?'Quote pending':'$'+(estimateTotal(p,booking.size)-winterDiscount())}</strong><span>${escapeHtml(booking.vehicle)} · ${booking.date||'Date not selected'} · ${booking.time||''}</span>${winterDiscount()?`<span>Winter Weekday Special · −$${winterDiscount()}</span>`:''}${selectedAddOns().map(a=>`<span>${a.name} · +$${a.price}</span>`).join('')}${booking.pet&&['interior','complete'].includes(p.id)?'<span>Heavy pet hair removal · Price determined after inspection (not included in estimate)</span>':''}<span>Scheduled service time: ${liveBooking.selected?durationLabel(liveBooking.selected.duration):'Choose an available time'}</span></div><div class="field-grid simplified-fields"><label class="field">Full name<input autocomplete="name" id="booking-name" placeholder="Full name" oninput="booking.name=this.value" value="${escapeHtml(booking.name)}"></label><label class="field">Mobile phone <small>For appointment updates</small><input type="tel" autocomplete="tel" id="booking-phone" placeholder="(555) 555-5555" oninput="booking.phone=this.value" value="${escapeHtml(booking.phone)}"></label><label class="field full">Service street address<input autocomplete="street-address" id="booking-address" placeholder="Street number and name, Johnson County" oninput="booking.address=this.value" value="${escapeHtml(booking.address)}"></label>${referralField()}</div><div class="service-area-note">📍 Serving Johnson County, Kansas · Water and electricity access required.</div><p class="availability-note">Your details will be sent securely to Square to schedule your appointment. We’ll arrive within your selected window. Final condition-based charges require your approval. We use your name, phone number, vehicle and service address to arrange your detail through Square.</p><p class="availability-note"><strong>Appointment updates:</strong> If we’re delayed, the weather changes our plans, or we need to cancel or reschedule, we’ll text the mobile number you provide.</p><label style="position:absolute;left:-10000px" aria-hidden="true">Website<input id="booking-website" tabindex="-1" autocomplete="off"></label><p id="booking-error" role="alert"></p><div class="actions"><button class="btn secondary" onclick="prevBooking()">← Back</button><button class="btn" id="submit-booking" onclick="submitSquareBooking()">Book Appointment →</button></div>`}function localISO(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}function changeWeek(n){booking.week=Math.max(0,Math.min(11,booking.week+n));booking.date='';booking.time='';liveBooking.selected=null;liveBooking.requestId=null;liveBooking.submission=null;liveBooking.slots=[];drawBooking()}function setBookingDate(d){booking.date=d;booking.time='';liveBooking.selected=null;liveBooking.requestId=null;liveBooking.submission=null;liveBooking.slots=[];drawBooking();loadSquareTimes(d)}function setBookingTime(t){booking.time=t;drawBooking()}function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function choosePack(id){clearSquareChoice();booking.pack=id;pruneAddOns();booking.size=null;drawBooking()}// Size tiers: 0 = cars/hatchbacks/wagons; 1 = compact/midsize SUVs and light-duty pickups;
// 2 = large/three-row SUVs, vans, and heavy-duty/oversize pickups.
const vehicles=[
['Honda Civic',0],['Honda Accord',0],['Honda Fit',0],['Honda CR-V',1],['Honda Pilot',2],['Honda Odyssey',2],['Toyota Corolla',0],['Toyota Camry',0],['Toyota Prius',0],['Toyota RAV4',1],['Toyota Highlander',2],['Toyota 4Runner',1],['Toyota Tacoma',1],['Toyota Tundra',1],['Toyota Sienna',2],['Toyota Sequoia',2],['Nissan Altima',0],['Nissan Sentra',0],['Nissan Rogue',1],['Nissan Pathfinder',2],['Nissan Frontier',1],['Nissan Armada',2],['Hyundai Elantra',0],['Hyundai Sonata',0],['Hyundai Tucson',1],['Hyundai Santa Fe',1],['Hyundai Palisade',2],['Kia Forte',0],['Kia K5',0],['Kia Sportage',1],['Kia Sorento',2],['Kia Telluride',2],['Kia Carnival',2],['Ford Focus',0],['Ford Fusion',0],['Ford Mustang',0],['Ford Escape',1],['Ford Explorer',2],['Ford Bronco',1],['Ford Ranger',1],['Ford F-150',1],['Ford Expedition',2],['Ford F-250',2],['Ford Transit',2],['Chevrolet Malibu',0],['Chevrolet Camaro',0],['Chevrolet Equinox',1],['Chevrolet Blazer',1],['Chevrolet Traverse',2],['Chevrolet Tahoe',2],['Chevrolet Suburban',2],['Chevrolet Silverado 1500',1],['Chevrolet Silverado 2500',2],['GMC Terrain',1],['GMC Acadia',2],['GMC Sierra 1500',1],['GMC Yukon',2],['GMC Yukon XL',2],['Ram 1500',1],['Ram 2500',2],['Jeep Compass',1],['Jeep Wrangler',1],['Jeep Grand Cherokee',1],['Jeep Wagoneer',2],['Subaru Impreza',0],['Subaru Legacy',0],['Subaru Crosstrek',1],['Subaru Forester',1],['Subaru Outback',1],['Mazda Mazda3',0],['Mazda Mazda6',0],['Mazda CX-5',1],['Mazda CX-50',1],['Mazda CX-9',2],['Volkswagen Jetta',0],['Volkswagen Passat',0],['Volkswagen Tiguan',1],['Volkswagen Atlas',2],['BMW 3 Series',0],['BMW 5 Series',0],['BMW X3',1],['BMW X5',1],['BMW X7',2],['Audi A4',0],['Audi A6',0],['Audi Q5',1],['Audi Q7',2],['Mercedes-Benz C-Class',0],['Mercedes-Benz E-Class',0],['Mercedes-Benz GLC',1],['Mercedes-Benz GLE',1],['Mercedes-Benz GLS',2],['Lexus IS 350',0],['Lexus ES 350',0],['Lexus RX 350',1],['Lexus GX 460',2],['Lexus LX 600',2],['Acura TSX',0],['Acura TLX',0],['Acura RDX',1],['Acura MDX',2],['Tesla Model 3',0],['Tesla Model S',0],['Tesla Model Y',1],['Tesla Model X',2],['Chrysler Pacifica',2],['Dodge Charger',0],['Dodge Durango',2],['Cadillac Escalade',2],['Lincoln Navigator',2],['Mini Cooper',0],['Porsche Macan',1],['Porsche Cayenne',1],
["Honda Insight",0],["Honda Clarity",0],["Honda CR-Z",0],["Honda Prelude",0],["Honda HR-V",1],["Honda Passport",1],["Honda Ridgeline",1],["Honda Prologue",1],
["Toyota Avalon",0],["Toyota Yaris",0],["Toyota 86",0],["Toyota GR86",0],["Toyota GR Supra",0],["Toyota Crown",0],["Toyota Corolla Cross",1],["Toyota Venza",1],["Toyota C-HR",1],["Toyota bZ4X",1],["Toyota Crown Signia",1],["Toyota FJ Cruiser",1],["Toyota Grand Highlander",2],
["Nissan Versa",0],["Nissan Maxima",0],["Nissan Leaf",0],["Nissan 370Z",0],["Nissan Z",0],["Nissan Cube",0],["Nissan Kicks",1],["Nissan Juke",1],["Nissan Murano",1],["Nissan Xterra",1],["Nissan Ariya",1],["Nissan Titan",1],["Nissan Titan XD",2],["Nissan Quest",2],["Nissan NV3500",2],
["Hyundai Accent",0],["Hyundai Veloster",0],["Hyundai Ioniq",0],["Hyundai Ioniq 6",0],["Hyundai Genesis",0],["Hyundai Azera",0],["Hyundai Kona",1],["Hyundai Venue",1],["Hyundai Santa Cruz",1],["Hyundai Ioniq 5",1],["Hyundai Nexo",1],["Hyundai Ioniq 9",2],
["Kia Rio",0],["Kia Soul",1],["Kia Optima",0],["Kia Cadenza",0],["Kia Stinger",0],["Kia K4",0],["Kia Seltos",1],["Kia Niro",1],["Kia EV6",1],["Kia Sportage Hybrid",1],["Kia EV9",2],
["Ford Fiesta",0],["Ford Taurus",0],["Ford C-Max",0],["Ford Crown Victoria",0],["Ford Thunderbird",0],["Ford Edge",1],["Ford Maverick",1],["Ford Bronco Sport",1],["Ford Mustang Mach-E",1],["Ford F-150 Lightning",1],["Ford Flex",2],["Ford F-350",2],["Ford F-450",2],["Ford Excursion",2],["Ford Expedition MAX",2],["Ford E-Series",2],["Ford Transit Connect",2],
["Chevrolet Cruze",0],["Chevrolet Impala",0],["Chevrolet Sonic",0],["Chevrolet Spark",0],["Chevrolet Volt",0],["Chevrolet Bolt EV",0],["Chevrolet Corvette",0],["Chevrolet Cobalt",0],["Chevrolet HHR",0],["Chevrolet Trax",1],["Chevrolet Trailblazer",1],["Chevrolet Colorado",1],["Chevrolet Blazer EV",1],["Chevrolet Equinox EV",1],["Chevrolet Bolt EUV",1],["Chevrolet Captiva Sport",1],["Chevrolet Avalanche",1],["Chevrolet Silverado 3500",2],["Chevrolet Silverado EV",1],["Chevrolet Express",2],
["GMC Canyon",1],["GMC Envoy",1],["GMC Hummer EV SUV",2],["GMC Sierra 2500",2],["GMC Sierra 3500",2],["GMC Sierra EV",1],["GMC Hummer EV Pickup",2],["GMC Savana",2],
["Ram 3500",2],["Ram ProMaster",2],["Ram ProMaster City",2],
["Jeep Renegade",1],["Jeep Cherokee",1],["Jeep Liberty",1],["Jeep Gladiator",1],["Jeep Patriot",1],["Jeep Commander",2],["Jeep Grand Cherokee L",2],["Jeep Grand Wagoneer",2],["Jeep Wagoneer L",2],["Jeep Grand Wagoneer L",2],
["Subaru WRX",0],["Subaru BRZ",0],["Subaru Ascent",2],["Subaru Solterra",1],["Subaru Baja",1],["Subaru Tribeca",2],
["Mazda MX-5 Miata",0],["Mazda Mazda2",0],["Mazda RX-8",0],["Mazda CX-3",1],["Mazda CX-30",1],["Mazda CX-7",1],["Mazda CX-70",1],["Mazda CX-90",2],
["Volkswagen Golf",0],["Volkswagen GTI",0],["Volkswagen Golf R",0],["Volkswagen Beetle",0],["Volkswagen Arteon",0],["Volkswagen CC",0],["Volkswagen Eos",0],["Volkswagen Taos",1],["Volkswagen ID.4",1],["Volkswagen Touareg",1],["Volkswagen Atlas Cross Sport",1],["Volkswagen ID. Buzz",2],["Volkswagen Routan",2],
["BMW 1 Series",0],["BMW 2 Series",0],["BMW 4 Series",0],["BMW 6 Series",0],["BMW 7 Series",0],["BMW 8 Series",0],["BMW i3",0],["BMW i4",0],["BMW i5",0],["BMW i7",0],["BMW Z4",0],["BMW X1",1],["BMW X2",1],["BMW X4",1],["BMW X6",1],["BMW iX",1],["BMW XM",1],
["Audi A3",0],["Audi A5",0],["Audi A7",0],["Audi A8",0],["Audi TT",0],["Audi R8",0],["Audi S3",0],["Audi S4",0],["Audi S5",0],["Audi RS 3",0],["Audi e-tron GT",0],["Audi Q3",1],["Audi Q4 e-tron",1],["Audi Q6 e-tron",1],["Audi Q8",1],["Audi Q8 e-tron",1],["Audi e-tron",1],
["Mercedes-Benz A-Class",0],["Mercedes-Benz CLA",0],["Mercedes-Benz CLS",0],["Mercedes-Benz S-Class",0],["Mercedes-Benz CLE",0],["Mercedes-Benz SL",0],["Mercedes-Benz SLC",0],["Mercedes-Benz EQE",0],["Mercedes-Benz EQS",0],["Mercedes-Benz GLA",1],["Mercedes-Benz GLB",1],["Mercedes-Benz GLK",1],["Mercedes-Benz G-Class",2],["Mercedes-Benz EQB",1],["Mercedes-Benz EQE SUV",1],["Mercedes-Benz EQS SUV",2],["Mercedes-Benz Sprinter",2],["Mercedes-Benz Metris",2],
["Lexus IS 250",0],["Lexus IS 300",0],["Lexus ES 300h",0],["Lexus GS 350",0],["Lexus LS 460",0],["Lexus LS 500",0],["Lexus RC 350",0],["Lexus LC 500",0],["Lexus CT 200h",0],["Lexus UX 250h",1],["Lexus UX 300h",1],["Lexus NX 200t",1],["Lexus NX 300",1],["Lexus NX 350",1],["Lexus RX 330",1],["Lexus RX 350h",1],["Lexus RX 450h",1],["Lexus RZ 450e",1],["Lexus GX 470",2],["Lexus GX 550",2],["Lexus LX 470",2],["Lexus LX 570",2],["Lexus LX 700h",2],["Lexus TX 350",2],
["Acura Integra",0],["Acura ILX",0],["Acura TL",0],["Acura RL",0],["Acura RLX",0],["Acura NSX",0],["Acura ZDX",1],["Acura ADX",1],
["Tesla Cybertruck",2],
["Chrysler 200",0],["Chrysler 300",0],["Chrysler Sebring",0],["Chrysler Crossfire",0],["Chrysler PT Cruiser",0],["Chrysler Town & Country",2],["Chrysler Voyager",2],
["Dodge Challenger",0],["Dodge Dart",0],["Dodge Avenger",0],["Dodge Neon",0],["Dodge Journey",1],["Dodge Hornet",1],["Dodge Nitro",1],["Dodge Grand Caravan",2],["Dodge Ram 1500",1],["Dodge Ram 2500",2],["Dodge Ram 3500",2],
["Cadillac CT4",0],["Cadillac CT5",0],["Cadillac CT6",0],["Cadillac ATS",0],["Cadillac CTS",0],["Cadillac DTS",0],["Cadillac XTS",0],["Cadillac XT4",1],["Cadillac XT5",1],["Cadillac XT6",2],["Cadillac SRX",1],["Cadillac Lyriq",1],["Cadillac Optiq",1],["Cadillac Escalade ESV",2],["Cadillac Escalade IQ",2],
["Lincoln MKZ",0],["Lincoln MKS",0],["Lincoln Continental",0],["Lincoln Town Car",0],["Lincoln Corsair",1],["Lincoln Nautilus",1],["Lincoln Aviator",2],["Lincoln MKC",1],["Lincoln MKX",1],["Lincoln MKT",2],["Lincoln Navigator L",2],
["Mini Cooper Hardtop",0],["Mini Cooper Convertible",0],["Mini Clubman",0],["Mini Countryman",1],["Mini Paceman",1],
["Porsche 911",0],["Porsche 718 Cayman",0],["Porsche 718 Boxster",0],["Porsche Panamera",0],["Porsche Taycan",0],
["Buick LaCrosse",0],["Buick Regal",0],["Buick Verano",0],["Buick Lucerne",0],["Buick LeSabre",0],["Buick Park Avenue",0],["Buick Encore",1],["Buick Encore GX",1],["Buick Envista",1],["Buick Envision",1],["Buick Rendezvous",1],["Buick Enclave",2],
["Volvo S40",0],["Volvo S60",0],["Volvo S80",0],["Volvo S90",0],["Volvo V60",0],["Volvo V90",0],["Volvo C30",0],["Volvo C70",0],["Volvo XC40",1],["Volvo XC60",1],["Volvo XC70",1],["Volvo XC90",2],["Volvo EX30",1],["Volvo EX40",1],["Volvo EC40",1],["Volvo EX90",2],
["Genesis G70",0],["Genesis G80",0],["Genesis G90",0],["Genesis GV60",1],["Genesis GV70",1],["Genesis GV80",1],
["Infiniti G35",0],["Infiniti G37",0],["Infiniti Q40",0],["Infiniti Q50",0],["Infiniti Q60",0],["Infiniti Q70",0],["Infiniti EX35",1],["Infiniti FX35",1],["Infiniti QX30",1],["Infiniti QX50",1],["Infiniti QX55",1],["Infiniti QX60",2],["Infiniti JX35",2],["Infiniti QX56",2],["Infiniti QX80",2],
["Mitsubishi Lancer",0],["Mitsubishi Mirage",0],["Mitsubishi Mirage G4",0],["Mitsubishi Galant",0],["Mitsubishi Eclipse",0],["Mitsubishi Outlander",1],["Mitsubishi Outlander Sport",1],["Mitsubishi Eclipse Cross",1],["Mitsubishi Endeavor",1],
["Land Rover Discovery Sport",1],["Land Rover Discovery",2],["Land Rover LR2",1],["Land Rover LR3",2],["Land Rover LR4",2],["Land Rover Defender 90",1],["Land Rover Defender 110",1],["Land Rover Range Rover Evoque",1],["Land Rover Range Rover Velar",1],["Land Rover Range Rover Sport",1],["Land Rover Defender 130",2],["Land Rover Range Rover",2],
["Jaguar XE",0],["Jaguar XF",0],["Jaguar XJ",0],["Jaguar F-Type",0],["Jaguar E-Pace",1],["Jaguar F-Pace",1],["Jaguar I-Pace",1],
["Alfa Romeo Giulia",0],["Alfa Romeo 4C",0],["Alfa Romeo Stelvio",1],["Alfa Romeo Tonale",1],
["Fiat 500",0],["Fiat 500e",0],["Fiat 500L",0],["Fiat 124 Spider",0],["Fiat 500X",1],
["Rivian R1T",1],["Rivian R1S",2],
["Lucid Air",0],["Lucid Gravity",2],
["Polestar 1",0],["Polestar 2",0],["Polestar 3",1],["Polestar 4",1],
["Pontiac G6",0],["Pontiac G8",0],["Pontiac Grand Prix",0],["Pontiac Grand Am",0],["Pontiac Vibe",0],["Pontiac Solstice",0],["Pontiac Firebird",0],["Pontiac Torrent",1],["Pontiac Aztek",1],["Pontiac Montana",2],
["Saturn Ion",0],["Saturn Aura",0],["Saturn S-Series",0],["Saturn Sky",0],["Saturn Vue",1],["Saturn Outlook",2],["Saturn Relay",2],
["Scion tC",0],["Scion xB",0],["Scion xD",0],["Scion iA",0],["Scion iM",0],["Scion FR-S",0],["Scion iQ",0],
["Saab 9-3",0],["Saab 9-5",0],["Saab 9-4X",1],["Saab 9-7X",1],
["Suzuki SX4",0],["Suzuki Kizashi",0],["Suzuki Aerio",0],["Suzuki Grand Vitara",1],["Suzuki XL7",2],["Suzuki Equator",1],
["Isuzu Rodeo",1],["Isuzu Trooper",1],["Isuzu Ascender",2],["Isuzu i-Series",1],
["Hummer H3",1],["Hummer H2",2],["Hummer H1",2],
["Oldsmobile Alero",0],["Oldsmobile Intrigue",0],["Oldsmobile Cutlass",0],["Oldsmobile Bravada",1],["Oldsmobile Silhouette",2],
["Mercury Milan",0],["Mercury Grand Marquis",0],["Mercury Sable",0],["Mercury Mariner",1],["Mercury Mountaineer",2],["Mercury Monterey",2]
];
const normalizeVehicle=v=>v.toLowerCase().replace(/\b(19|20)\d{2}\b/g,'').replace(/[^a-z0-9]/g,'').replace(/^(the|my)/,'');
function editDistance(a,b){let prev=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=next}return prev[b.length]}
function vehicleMatches(raw){let q=normalizeVehicle(raw);if(!q)return[];return vehicles.map(([name,tier])=>{let n=normalizeVehicle(name),words=name.toLowerCase().split(/[\s-]+/),model=normalizeVehicle(words.slice(1).join(' '));let score=n===q?0:n.startsWith(q)?1:model.startsWith(q)?2:n.includes(q)?3:model.includes(q)?4:10+Math.min(editDistance(q,n),editDistance(q,model));return {name,tier,score}}).filter(x=>x.score<=4||x.score<=10+Math.max(1,Math.floor(q.length*.35))).sort((a,b)=>a.score-b.score||a.name.localeCompare(b.name)).slice(0,7)}
function exactVehicle(v){let n=normalizeVehicle(v);return vehicles.find(x=>normalizeVehicle(x[0])===n)||null}
function onVehicleInput(v){clearSquareChoice();booking.vehicle=v;booking.size=null;renderSuggestions();updateVehicleQuote()}
function renderSuggestions(){let el=document.getElementById('vehicle-suggestions'),input=document.getElementById('vehicle-input');if(!el)return;let matches=vehicleMatches(booking.vehicle);if(exactVehicle(booking.vehicle)||!booking.vehicle.trim())matches=[];el.innerHTML=matches.map((x,i)=>`<button type="button" role="option" class="suggestion" onclick="selectVehicle(${vehicles.findIndex(v=>v[0]===x.name)})">${escapeHtml(x.name)}</button>`).join('');el.hidden=!matches.length;if(input)input.setAttribute('aria-expanded',String(!!matches.length))}
function selectVehicle(i){clearSquareChoice();let v=vehicles[i];if(!v)return;booking.vehicle=v[0];booking.size=v[1];document.getElementById('vehicle-input').value=v[0];renderSuggestions();updateVehicleQuote()}
function vehicleKeydown(event){if(event.key==='Escape'){document.getElementById('vehicle-suggestions').hidden=true;return}if(event.key==='ArrowDown'){let btn=document.querySelector('#vehicle-suggestions .suggestion');if(btn){event.preventDefault();btn.focus()}}if(event.key==='Enter'){let matches=vehicleMatches(booking.vehicle);if(matches.length&&!exactVehicle(booking.vehicle)){event.preventDefault();selectVehicle(vehicles.findIndex(v=>v[0]===matches[0].name))}}}
function updateVehicleQuote(){let el=document.getElementById('vehicle-quote'),btn=document.getElementById('vehicle-next');if(!el)return;let found=exactVehicle(booking.vehicle),tier=found?found[1]:null;booking.size=tier;let p=packages.find(x=>x.id===booking.pack);if(tier===null){el.innerHTML=`<p class="muted">Start typing your vehicle, then select the matching model from the suggestions. If your model isn't listed, <a href="tel:+19139059935">call (913) 905-9935</a> or <a href="sms:+19139059935">text us</a> for a quote. If I don’t answer, please leave a message.</p>`;btn.disabled=true;return}renderQuote(tier,p);btn.disabled=false}
function renderQuote(tier,p){const sizes=['Sedan / coupe','SUV / truck','Oversized'];let upgrade='';if(p.id!=='complete'){const full=packages.find(x=>x.id==='complete');const other=packages.find(x=>x.id===(p.id==='interior'?'exterior':'interior'));const saving=p.prices[tier]+other.prices[tier]-full.prices[tier];upgrade=`<div class="upgrade-offer"><div class="upgrade-kicker">✦ THE COMPLETE EXPERIENCE</div><h3>Give your whole car a reset.</h3><p>Interior + exterior in one visit. <strong>Save $${saving}</strong> compared with booking both separately.</p><div class="upgrade-bottom"><span>Full Reset <strong>$${full.prices[tier]}</strong></span><button class="btn" onclick="chooseUpgrade()">Upgrade to Complete →</button></div></div>`}document.getElementById('vehicle-quote').innerHTML=`<div class="quote-result"><span>${sizes[tier]} · YOUR ESTIMATED PRICE</span><strong>$${estimateTotal(p,tier)}</strong><small>${p.name} · Service time shown with available appointments</small><p>Final price may change for unusually heavy soil or vehicle condition, with your approval.</p></div>${addOnChoices()}${['interior','complete'].includes(p.id)?'<label class="pet-option"><input type="checkbox" '+(booking.pet?'checked':'')+' onchange="booking.pet=this.checked"> Heavy pet hair removal · Price determined after inspection</label>':''}${upgrade}`}
function chooseUpgrade(){clearSquareChoice();booking.pack='complete';pruneAddOns();booking.step=1;drawBooking();document.querySelector('.booking-shell').scrollIntoView({behavior:'smooth',block:'start'})}
function nextBooking(){if(booking.step<3){booking.step++;drawBooking();document.querySelector('.booking-shell').scrollIntoView({behavior:'smooth',block:'start'})}}function prevBooking(){if(booking.step>0){booking.step--;drawBooking()}}let quizStep=0,quizAnswers=[];const quizQuestions=[{q:'What does your vehicle need most?',a:['The interior needs attention','The exterior needs attention','Both inside and outside','Just regular upkeep']},{q:'How long has it been since your last thorough detail?',a:['Within the last month','1–3 months','More than 3 months','Not sure']},{q:'What is your biggest concern?',a:['Dirty seats, carpets or surfaces','Paint, wheels or road grime','A complete refresh','Keeping a clean car clean']},{q:'How often would you like it cleaned?',a:['Just this once','Every month','Every few months','I am not sure']}];function openQuiz(){quizStep=0;quizAnswers=[];document.getElementById('quiz-overlay').classList.add('open');drawQuiz()}function closeQuiz(){document.getElementById('quiz-overlay').classList.remove('open')}function drawQuiz(){let e=document.getElementById('quiz-content');if(quizStep<quizQuestions.length){let q=quizQuestions[quizStep];e.innerHTML=`<div class="eyebrow" style="color:var(--orange)">PACKAGE FINDER · ${quizStep+1} OF 4</div><h2>${q.q}</h2><div class="quiz-options">${q.a.map((v,i)=>`<button onclick="answerQuiz(${i})">${v} →</button>`).join('')}</div>`}else{let votes=[0,0,0,0];votes[quizAnswers[0]]+=3;votes[quizAnswers[2]]+=2;if(quizAnswers[3]===1)votes[3]+=3;let idx=votes.indexOf(Math.max(...votes));let p=packages[idx];e.innerHTML=`<div class="eyebrow" style="color:var(--orange)">YOUR MIDWEST MATCH</div><h2>${p.name}</h2><p>${p.kind} · Starting at $${p.prices[0]}${idx===3?'/mo · Available after a Cabin Refresh':''}</p><img src="${A+p.img}" alt="${p.kind}" style="height:180px;width:100%;object-fit:cover;border-radius:10px;margin:15px 0"><a class="btn" href="${p.id==='maintenance'?'services.html#maintenance':'booking.html?package='+p.id}">Choose This Package →</a>`}}function answerQuiz(n){quizAnswers.push(n);quizStep++;drawQuiz()}
function clearSquareChoice(){liveBooking.request++;liveBooking.slots=[];liveBooking.selected=null;liveBooking.requestId=null;liveBooking.submission=null;liveBooking.error='';liveBooking.loading=false;booking.date='';booking.time='';}
const liveBooking={slots:[],selected:null,loading:false,error:"",requestId:null,submission:null,request:0,sending:false};
const businessDay=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function durationLabel(minutes){
 const hours=Math.floor(minutes/60),remaining=minutes%60;
 return [hours?hours+' '+(hours===1?'hour':'hours'):'',remaining?remaining+' '+(remaining===1?'minute':'minutes'):''].filter(Boolean).join(' ');
}
const arrivalLabel=start=>{const format=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',minute:'2-digit'});const date=new Date(start);const windowMinutes=format.format(date)==='6:15 PM'?15:30;return format.format(date)+' – '+format.format(new Date(date.getTime()+windowMinutes*60000));};
async function bookingAPI(path,body){
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),path==='create'?65000:20000);
 try{
  const response=await fetch('/api/booking/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:controller.signal});
  const data=await response.json().catch(error=>{
   if(!response.ok)error.status=response.status;
   throw error;
  });
  if(!response.ok){
   const error=new Error(data.error||'Unable to load booking. Please try again.');
   error.code=data.code;
   error.status=response.status;
   throw error;
  }
  return data;
 }catch(error){
  if(controller.signal.aborted)throw new Error('The booking server took too long to respond.');
  throw error;
 }finally{clearTimeout(timeout)}
}
function drawLiveDates(){
 const day=businessDay(),base=new Date(day+'T12:00:00Z');base.setUTCDate(base.getUTCDate()+booking.week*7);
 const days=Array.from({length:7},(_,i)=>{
  const d=new Date(base);
  d.setUTCDate(base.getUTCDate()+i);
  return {
   iso:d.toISOString().slice(0,10),
   label:d.toLocaleDateString('en-US',{timeZone:'UTC',weekday:'short',month:'short',day:'numeric'}),
   closed:bookingPolicy.bookingDayClosed(d.toISOString().slice(0,10)),
   outsideOffer:winterFlow()&&!bookingPolicy.winterOfferEligible(d.toISOString().slice(0,10))
  };
 });
 const dateTiles=days.map(d=>d.closed||d.outsideOffer
  ? `<button class="date-tile" disabled aria-label="${d.label} (${d.closed?'closed':'outside offer dates'})">${d.label}</button>`
  : `<button class="date-tile ${booking.date===d.iso?'selected':''}" onclick="setBookingDate('${d.iso}')">${d.label}</button>`
 ).join('');
 document.getElementById('booking-panel').innerHTML='<h2>Pick a Day & Arrival Window</h2><p class="muted">Weekend appointments only. Saturday arrival windows are 1:30–2:00 p.m. and 4:30–5:00 p.m. Through January 31, Sunday starts are 8 and 10 a.m., noon, and 2 p.m. Times are subject to existing bookings and service length. All times are Central Time.</p>'+(winterFlow()?'<p class="muted">Offer applies to eligible Monday–Wednesday Cabin Refresh appointments through February 28.</p>':'')+'<div class="week-nav"><button class="week-arrow" aria-label="Previous week" onclick="changeWeek(-1)" '+(booking.week===0?'disabled':'')+'>←</button><strong>'+days[0].label+' – '+days[6].label+'</strong><button class="week-arrow" aria-label="Next week" onclick="changeWeek(1)" '+(booking.week>=11?'disabled':'')+'>→</button></div><div class="date-grid week-grid">'+dateTiles+'</div>'+
 (booking.date?'<h3 class="slot-heading">Arrival windows</h3>'+(liveBooking.loading?'<p role="status">Checking availability…</p>':liveBooking.error?'<p role="alert">'+escapeHtml(liveBooking.error)+'</p><button class="btn secondary" onclick="loadSquareTimes(booking.date)">Try Again</button>':liveBooking.slots.length?'<div class="time-grid">'+liveBooking.slots.map((slot,i)=>'<button class="time-tile '+(liveBooking.selected?.token===slot.token?'selected':'')+'" onclick="chooseSquareTime('+i+')">'+escapeHtml(arrivalLabel(slot.start))+' · '+durationLabel(slot.duration)+'</button>').join('')+'</div>':'<p class="muted">No available appointments for this service on this day. Please choose another date.</p>'):'<p class="muted">Choose a date to see arrival windows.</p>')+
 '<p class="availability-note">Availability comes from our scheduling calendar and is checked again when you book. We’ll arrive within your selected window.</p><div class="actions"><button class="btn secondary" onclick="prevBooking()">← Back</button><button class="btn" '+(liveBooking.selected&&!liveBooking.loading?'':'disabled')+' onclick="nextBooking()">Your Details →</button></div>';
}
async function loadSquareTimes(date){
 const request=++liveBooking.request,pack=booking.pack,size=booking.size,addOns=[...booking.addOns];
 liveBooking.loading=true;liveBooking.error="";liveBooking.slots=[];liveBooking.selected=null;booking.time="";liveBooking.requestId=null;liveBooking.submission=null;drawLiveDates();
 try{const result=await bookingAPI('availability',{pack,size,addOns,date,...(winterFlow()?{offer:winterClaim}:{})});if(request!==liveBooking.request||booking.date!==date||booking.pack!==pack||booking.size!==size)return;liveBooking.slots=result.slots;}
 catch(e){if(request===liveBooking.request)liveBooking.error=e.message}
 finally{if(request===liveBooking.request){liveBooking.loading=false;if(booking.step===2)drawLiveDates()}}
}
function chooseSquareTime(i){liveBooking.selected=liveBooking.slots[i];liveBooking.requestId=null;liveBooking.submission=null;booking.time=arrivalLabel(liveBooking.selected.start);drawLiveDates();}
function newBookingRequestId(){
 if(typeof crypto.randomUUID==='function')return crypto.randomUUID();
 const bytes=crypto.getRandomValues(new Uint8Array(16));
 bytes[6]=(bytes[6]&15)|64;
 bytes[8]=(bytes[8]&63)|128;
 const hex=Array.from(bytes,byte=>byte.toString(16).padStart(2,'0')).join('');
 return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
}
async function sendBookingSubmission(submission){
 try{
  return await bookingAPI('create',submission);
 }catch(error){
  // The first request may have reached Square. Reuse the exact payload and request ID.
  if(!(error instanceof TypeError)&&error.status!==502&&error.status!==504)throw error;
  return bookingAPI('create',submission);
 }
}
async function submitSquareBooking(){
 if(liveBooking.sending)return;
 const error=document.getElementById('booking-error'),button=document.getElementById('submit-booking');
 if(!liveBooking.selected){error.textContent='Please go back and choose an available time.';return}
 const controls=document.querySelectorAll('#booking-panel input, #booking-panel button');
 liveBooking.sending=true;
 controls.forEach(control=>control.disabled=true);
 button.textContent='Booking…';error.textContent='';
 try{
 if(!liveBooking.submission){
  liveBooking.requestId=liveBooking.requestId||newBookingRequestId();
  liveBooking.submission={
   requestId:liveBooking.requestId,token:liveBooking.selected.token,
   name:document.getElementById('booking-name').value,
   phone:document.getElementById('booking-phone').value,
   address:document.getElementById('booking-address').value,
   vehicle:booking.vehicle,pet:booking.pet&&['interior','complete'].includes(booking.pack),
   website:document.getElementById('booking-website').value,
   ...(referralAllowed()&&booking.referral.trim()?{referral:booking.referral.trim()}:{})
  };
 }
 const result=await sendBookingSubmission(liveBooking.submission);
 if(!result.id||!result.start||!['ACCEPTED','PENDING'].includes(result.status))throw new Error('No booking confirmation was returned.');
 const pending=result.status==='PENDING';
 const panel=document.getElementById('booking-panel');
 const title=pending?'Appointment request received':'Your appointment is booked!';
 const message=pending
  ?'Your request is awaiting approval. We’ll contact you when your appointment is confirmed.'
  :'You’re confirmed for the date and arrival window below.';
 panel.innerHTML=`<h2 id="booking-result-title" tabindex="-1">${title}</h2>
  <p><strong>${message}</strong></p>
  <div class="booking-summary">
   <strong>${escapeHtml(packages.find(p=>p.id===booking.pack).name)}</strong>
   <span>${escapeHtml(booking.date)} · ${escapeHtml(arrivalLabel(result.start))} Central Time</span>
   <span>Booking reference: ${escapeHtml(result.id)}</span>
   ${winterDiscount()?`<span>Winter Weekday Special · $${winterDiscount()} off at payment</span>`:''}
  </div>
  ${liveBooking.submission.referral?'<p>Referral under review. We’ll confirm eligibility and apply the $20 at payment if approved.</p>':''}
  <p>We’ll text the mobile number you provided if anything changes or we’re running behind.</p>`;
 document.getElementById('booking-result-title').focus({preventScroll:true});
 panel.scrollIntoView({
  behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',
  block:'center'
 });
 }catch(e){
  if(!e.status||e.status>=500){
   error.innerHTML='We couldn’t verify your booking. Use Retry Confirmation to check the same request, or <a href="sms:+19139059935">text (913) 905-9935</a> before starting a new booking.';
   const code=e.code||('HTTP '+(e.status||'unavailable'));
   error.append(' Error code: '+code+'.');
   button.disabled=false;
   button.textContent='Retry Confirmation';
  }else{
   error.textContent=e.message;
   liveBooking.submission=null;
   if(e.code==='SLOT_TAKEN'||e.code==='SLOT_EXPIRED'){
    liveBooking.selected=null;
    liveBooking.requestId=null;
   }
   controls.forEach(control=>control.disabled=false);
   button.textContent='Book Appointment →';
  }
 }
 finally{liveBooking.sending=false}
}
document.getElementById('app').innerHTML=header()+(['terms','privacy'].includes(page)?document.getElementById('app').innerHTML:page==='index'?home():page==='services'?detail():page==='booking'?bookingPage():about())+foot()+`<div class="quiz-overlay" id="quiz-overlay" onclick="if(event.target===this)closeQuiz()"><div class="quiz-dialog"><button class="quiz-close" aria-label="Close quiz" onclick="closeQuiz()">×</button><div id="quiz-content"></div></div></div>`;if(page==='booking'){
 import('/booking-policy.js?v=saturday-arrivals').then(policy=>{bookingPolicy=policy;drawBooking()}).catch(()=>{
  document.getElementById('booking-panel').innerHTML='<p role="alert">Unable to load online booking. Refresh this page or <a href="sms:+19139059935">text us to schedule</a>.</p>';
 });
}
