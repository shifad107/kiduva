import {useEffect,useMemo,useState} from 'react';
import SmartAssistant from './SmartAssistant';
import {Search,ShoppingBag,Heart,UserRound,Menu,ArrowRight,ArrowLeft,Plus,LayoutDashboard,Package,Boxes,ClipboardList,Users,Tags,BarChart3,Settings,Bell,X,Pencil,Trash2,ImagePlus,Sparkles,Truck,ShieldCheck,RotateCcw,SlidersHorizontal,CheckCircle2,ExternalLink} from 'lucide-react';
type Product={id:number|string;name:string;category:string;price:number;sku:string;stock:number;image:string;description:string};
type PreviewProduct=Product&{spriteIndex?:number;ageRange?:string;colour?:string};
const seed:PreviewProduct[]=[
  {
    "id": 1,
    "name": "Teddy Bear Shirt & Shorts",
    "category": "Newborn Sets",
    "price": 399,
    "sku": "KDV-BOY-01",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 0,
    "ageRange": "0–24 Months",
    "colour": "Cream / Brown"
  },
  {
    "id": 2,
    "name": "Little Lion Denim Romper",
    "category": "Baby Rompers",
    "price": 449,
    "sku": "KDV-BOY-02",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 1,
    "ageRange": "0–24 Months",
    "colour": "Sky Blue"
  },
  {
    "id": 3,
    "name": "Sage Leaf Shirt & Shorts",
    "category": "Newborn Sets",
    "price": 429,
    "sku": "KDV-BOY-03",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 2,
    "ageRange": "0–24 Months",
    "colour": "Sage Green"
  },
  {
    "id": 4,
    "name": "Navy Teddy Polo Set",
    "category": "Newborn Sets",
    "price": 449,
    "sku": "KDV-BOY-04",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 3,
    "ageRange": "0–24 Months",
    "colour": "Navy / Cream"
  },
  {
    "id": 5,
    "name": "Sunny Dinosaur Romper",
    "category": "Baby Rompers",
    "price": 379,
    "sku": "KDV-BOY-05",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 4,
    "ageRange": "0–24 Months",
    "colour": "Yellow / Green"
  },
  {
    "id": 6,
    "name": "Sailboat Navy Set",
    "category": "Newborn Sets",
    "price": 459,
    "sku": "KDV-BOY-06",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 5,
    "ageRange": "0–24 Months",
    "colour": "Navy Blue"
  },
  {
    "id": 7,
    "name": "Tiny Cars Tee & Shorts",
    "category": "Newborn Sets",
    "price": 349,
    "sku": "KDV-BOY-07",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 6,
    "ageRange": "0–24 Months",
    "colour": "Cream / Mustard"
  },
  {
    "id": 8,
    "name": "Rocket Explorer Dungaree",
    "category": "Baby Rompers",
    "price": 489,
    "sku": "KDV-BOY-08",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 7,
    "ageRange": "0–24 Months",
    "colour": "Denim Blue"
  },
  {
    "id": 9,
    "name": "Coastal Stripes Shirt Set",
    "category": "Newborn Sets",
    "price": 429,
    "sku": "KDV-BOY-09",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 8,
    "ageRange": "0–24 Months",
    "colour": "Blue Stripes"
  },
  {
    "id": 10,
    "name": "Little Fox Polo & Shorts",
    "category": "Newborn Sets",
    "price": 399,
    "sku": "KDV-BOY-10",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 9,
    "ageRange": "0–24 Months",
    "colour": "Rust / Beige"
  },
  {
    "id": 11,
    "name": "Pink Rose Bow Dress",
    "category": "Baby Frocks",
    "price": 449,
    "sku": "KDV-GIRL-01",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 10,
    "ageRange": "0–24 Months",
    "colour": "White / Pink"
  },
  {
    "id": 12,
    "name": "Sunshine Daisy Frock",
    "category": "Baby Frocks",
    "price": 399,
    "sku": "KDV-GIRL-02",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 11,
    "ageRange": "0–24 Months",
    "colour": "Mustard Yellow"
  },
  {
    "id": 13,
    "name": "Lilac Gingham Frock",
    "category": "Baby Frocks",
    "price": 429,
    "sku": "KDV-GIRL-03",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 12,
    "ageRange": "0–24 Months",
    "colour": "Lavender"
  },
  {
    "id": 14,
    "name": "Cherry Bow Cotton Dress",
    "category": "Baby Frocks",
    "price": 459,
    "sku": "KDV-GIRL-04",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 13,
    "ageRange": "0–24 Months",
    "colour": "White / Red"
  },
  {
    "id": 15,
    "name": "Mint Daisy Smocked Dress",
    "category": "Baby Frocks",
    "price": 479,
    "sku": "KDV-GIRL-05",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 14,
    "ageRange": "0–24 Months",
    "colour": "Mint Green"
  },
  {
    "id": 16,
    "name": "Blue Daisy Denim Dress",
    "category": "Baby Frocks",
    "price": 489,
    "sku": "KDV-GIRL-06",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 15,
    "ageRange": "0–24 Months",
    "colour": "Denim Blue"
  },
  {
    "id": 17,
    "name": "Sweetheart Ribbon Dress",
    "category": "Baby Frocks",
    "price": 429,
    "sku": "KDV-GIRL-07",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 16,
    "ageRange": "0–24 Months",
    "colour": "Cream / Pink"
  },
  {
    "id": 18,
    "name": "Berry Lace Ruffle Dress",
    "category": "Baby Frocks",
    "price": 469,
    "sku": "KDV-GIRL-08",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 17,
    "ageRange": "0–24 Months",
    "colour": "Berry Pink"
  },
  {
    "id": 19,
    "name": "Lemon Garden Sundress",
    "category": "Baby Frocks",
    "price": 399,
    "sku": "KDV-GIRL-09",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 18,
    "ageRange": "0–24 Months",
    "colour": "White / Yellow"
  },
  {
    "id": 20,
    "name": "Blush Pink Collar Dress",
    "category": "Baby Frocks",
    "price": 449,
    "sku": "KDV-GIRL-10",
    "stock": 10,
    "image": "/kiduva-twenty-outfits.webp",
    "description": "AI-generated product concept image for design preview only. Fabric composition, actual inventory, sizes and selling price are unverified; no live orders.",
    "spriteIndex": 19,
    "ageRange": "0–24 Months",
    "colour": "Peach Pink"
  }
];
const kidsSizes=Array.from({length:8},(_,i)=>`${i*3}–${(i+1)*3} Months`);
const cats=['Baby Rompers','Baby Frocks','Newborn Sets','Baby Nightwear'];const cash=(n:number)=>'₹'+n.toLocaleString('en-IN');
const categorySlug=(name:string)=>name.toLowerCase().replace(/\s+/g,'-');
const categoryFromPath=(path:string)=>{const slug=path.split('/')[2];return slug==='boys'?'Boys':slug==='girls'?'Girls':cats.find(c=>categorySlug(c)===slug)||'All'};
const pageFromPath=(path:string)=>path==='/admin'?'admin':path.startsWith('/products/')?'product':path==='/collections'?'collections':path.startsWith('/collections/')||path==='/shop'?'shop':['/about','/contact','/cart','/account'].includes(path)?path.slice(1):'home';
const productIdFromPath=(path:string)=>decodeURIComponent(path.split('/')[2]||'');
export default function App(){
const [splashPhase,setSplashPhase]=useState<'enter'|'exit'|'done'>('enter');
useEffect(()=>{
  const fadeTimer=window.setTimeout(()=>setSplashPhase('exit'),1600);
  const endTimer=window.setTimeout(()=>setSplashPhase('done'),2000);
  return ()=>{window.clearTimeout(fadeTimer);window.clearTimeout(endTimer)};
},[]);

const [shopifyItems,setShopifyItems]=useState<Product[]|null>(null),[adminAuthenticated,setAdminAuthenticated]=useState(false),[adminPassword,setAdminPassword]=useState(''),[adminError,setAdminError]=useState(''),[adminLoading,setAdminLoading]=useState(false),[shopifyProducts,setShopifyProducts]=useState<any[]>([]),[locations,setLocations]=useState<any[]>([]),[selectedLocation,setSelectedLocation]=useState(''),[items,setItems]=useState<PreviewProduct[]>(()=>{try{const saved=localStorage.getItem('kiduva_demo_products_v2');if(saved){const parsed=JSON.parse(saved);if(Array.isArray(parsed)&&parsed.every(p=>p&&typeof p.name==='string'&&typeof p.price==='number'&&typeof p.stock==='number'&&p.stock>=0))return parsed;}}catch{}return seed;}),[demoAuthenticated,setDemoAuthenticated]=useState(false),[page,setPage]=useState(()=>pageFromPath(window.location.pathname)),[tab,setTab]=useState('Overview'),[category,setCategory]=useState(()=>window.location.pathname.startsWith('/collections/')?categoryFromPath(window.location.pathname):'All'),[query,setQuery]=useState(''),[search,setSearch]=useState(''),[cart,setCart]=useState<(number|string)[]>([]),[likes,setLikes]=useState<(number|string)[]>([]),[toast,setToast]=useState(''),[modal,setModal]=useState(false),[edit,setEdit]=useState<Product|null>(null),[adjust,setAdjust]=useState<Product|null>(null),[delta,setDelta]=useState(''),[form,setForm]=useState({name:'',category:cats[0],price:'',sku:'',stock:'0',image:'',description:''});
useEffect(()=>{if(location.pathname==='/admin')setPage('admin');fetch('/api/admin/session').then(r=>r.json()).then(d=>setAdminAuthenticated(!!d.authenticated)).catch(()=>{});fetch('/api/store/products').then(r=>r.ok?r.json():Promise.reject()).then(d=>setShopifyItems(d.products.map((p:any)=>({id:p.id,name:p.title,category:'Shopify',price:Number(p.variants.nodes[0]?.price||0),sku:p.variants.nodes[0]?.id||'',stock:p.variants.nodes.reduce((n:number,v:any)=>n+(v.inventoryQuantity||0),0),image:p.featuredMedia?.preview?.image?.url||seed[0].image,description:p.descriptionHtml||''})))).catch(()=>{});},[]);const api=async(path:string,options?:RequestInit)=>{const r=await fetch(path,{credentials:'same-origin',...options,headers:{'Content-Type':'application/json',...(options?.headers||{})}});const d=await r.json();if(!r.ok)throw new Error(d.error||'Request failed');return d};const loadShopify=async()=>{try{const [p,l]=await Promise.all([api('/api/admin/products'),api('/api/admin/locations')]);setShopifyProducts(p.products);setLocations(l.locations);if(l.locations.length)setSelectedLocation(l.locations[0].id)}catch(e){setAdminError(String(e))}};useEffect(()=>{if(adminAuthenticated)loadShopify()},[adminAuthenticated]);const login=async()=>{setAdminLoading(true);setAdminError('');try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:adminPassword})});setAdminAuthenticated(true);setAdminPassword('')}catch(e){setAdminError(String(e))}finally{setAdminLoading(false)}};useEffect(()=>{try{localStorage.setItem('kiduva_demo_products_v2',JSON.stringify(items))}catch{}},[items]);const enterDemo=()=>{if(adminPassword==='Shifad'){setDemoAuthenticated(true);setAdminPassword('');setAdminError('');setTab('Products')}else{setAdminError('Incorrect demo password')}};const exitDemo=()=>{setDemoAuthenticated(false);setAdminPassword('');setTab('Overview')};const say=(s:string)=>{setToast(s);window.setTimeout(()=>setToast(''),2300)};
const adminItems=adminAuthenticated?shopifyProducts.map((p:any)=>({id:p.id,name:p.title,category:'Shopify',price:Number(p.variants.nodes[0]?.price||0),sku:p.variants.nodes[0]?.sku||'',stock:p.variants.nodes.reduce((n:number,v:any)=>n+(v.inventoryQuantity||0),0),image:p.featuredMedia?.preview?.image?.url||seed[0].image,description:p.descriptionHtml||''})):items;const displayItems=page==='admin'?adminItems:(shopifyItems??items);const listed=useMemo(()=>displayItems.filter(p=>(page==='shop'?category==='All'||(category==='Boys'?String(p.sku).startsWith('KDV-BOY-'):category==='Girls'?String(p.sku).startsWith('KDV-GIRL-'):p.category===category):true)&&p.name.toLowerCase().includes(query.toLowerCase())),[displayItems,page,category,query]);
const stock=displayItems.reduce((n,p)=>n+p.stock,0),low=displayItems.filter(p=>p.stock>0&&p.stock<=5).length,empty=displayItems.filter(p=>p.stock===0).length;
const create=()=>{setEdit(null);setForm({name:'',category:cats[0],price:'',sku:'',stock:'0',image:'',description:''});setModal(true)};
const editItem=(p:Product)=>{setEdit(p);setForm({name:p.name,category:p.category,price:String(p.price),sku:p.sku,stock:String(p.stock),image:p.image,description:p.description});setModal(true)};
const save=async()=>{if(adminAuthenticated){try{const body={title:form.name,descriptionHtml:form.description};if(edit&&typeof edit.id==='string'){await api('/api/admin/products',{method:'PATCH',body:JSON.stringify({id:edit.id,...body})})}else{await api('/api/admin/products',{method:'POST',body:JSON.stringify(body)})}await loadShopify();setModal(false);say('Saved as a Shopify draft. Configure variants before publishing.')}catch(e){say(String(e))}return;}if(!form.name.trim()||!form.sku.trim()||Number(form.price)<=0){say('Add a product name, SKU and valid price first');return;}const p:PreviewProduct={id:edit?.id??Math.max(0,...items.map(x=>typeof x.id==='number'?x.id:0))+1,name:form.name,category:form.category,price:Number(form.price),sku:form.sku,stock:Math.max(0,Number(form.stock)||0),image:form.image||seed[0].image,description:form.description,...(edit&&'spriteIndex' in edit?{spriteIndex:(edit as PreviewProduct).spriteIndex,ageRange:(edit as PreviewProduct).ageRange,colour:(edit as PreviewProduct).colour}: {})};setItems(old=>edit?old.map(x=>x.id===edit.id?p:x):[p,...old]);setModal(false);say(edit?'Product updated in this preview':'Product created in this preview');};
const saveStock=async()=>{if(adminAuthenticated){try{const p=shopifyProducts.find(x=>x.id===adjust?.id);const v=p?.variants?.nodes?.[0];if(!v||!selectedLocation)throw Error('Select a location and variant');await api('/api/admin/inventory',{method:'POST',body:JSON.stringify({inventoryItemId:v.inventoryItem.id,locationId:selectedLocation,delta:Number(delta),reason:'Owner stock adjustment'})});await loadShopify();setAdjust(null);say('Stock adjustment saved to Shopify')}catch(e){say(String(e))}return;}const n=Number(delta);if(!adjust||delta.trim()===''||!Number.isInteger(n)||adjust.stock+n<0){say('Invalid stock adjustment. Stock cannot go below zero.');return;}setItems(old=>old.map(p=>p.id===adjust.id?{...p,stock:p.stock+n}:p));setAdjust(null);say('Sample inventory updated');};
const [chosen,setChosen]=useState<PreviewProduct|null>(()=>{const id=productIdFromPath(window.location.pathname);return seed.find(p=>String(p.id)===id)||null}),[chosenSize,setChosenSize]=useState(''),[chosenQty,setChosenQty]=useState(1),[cartOpen,setCartOpen]=useState(false),[cartLines,setCartLines]=useState<{id:number|string;name:string;price:number;size:string;quantity:number}[]>([]);
const spriteStyle=(index:number,image='/kiduva-collection.png'):React.CSSProperties=>({backgroundImage:`url("${image}")`,backgroundSize:image.includes('twenty')?'500% 400%':'540% auto',backgroundPosition:image.includes('twenty')?`${(index%5)*25}% ${Math.floor(index/5)*100/3}%`:`${[2.3,26.6,50.8,74.9,98.6][index%5]}% ${index<5?23.5:72.7}%`});
const [flyingItem,setFlyingItem]=useState<{product:PreviewProduct;left:number;top:number;dx:number;dy:number;targetX:number;targetY:number}|null>(null);
const [cartBounce,setCartBounce]=useState(false);
const navigate=(path:string,mode:'push'|'pop'='push')=>{
 if(mode==='push')window.history.pushState({kiduvaNavigation:true},'',path);
 const destination=pageFromPath(path);
 setPage(destination);
 if(destination==='shop')setCategory(path.startsWith('/collections/')?categoryFromPath(path):'All');
 if(destination==='product'){
   const found=(shopifyItems??items).find(p=>String(p.id)===productIdFromPath(path));
   setChosen((found as PreviewProduct)||null);
   setChosenSize('');
   setChosenQty(1);
 }
 setCartOpen(false);
 window.scrollTo({top:0,left:0,behavior:'auto'});
};
const goBack=()=>{
 // Only navigate backward when we know the previous entry came from this storefront.
 // Direct visitors never get sent to an unrelated external site.
 if(window.history.state?.kiduvaNavigation){window.history.back();return;}
 navigate(page==='product'?'/shop':'/');
};
useEffect(()=>{
 const onPop=()=>navigate(window.location.pathname,'pop');
 window.addEventListener('popstate',onPop);
 return ()=>window.removeEventListener('popstate',onPop);
},[items,shopifyItems]);
useEffect(()=>{
 if(page==='product'&&!chosen){
  const match=(shopifyItems??items).find(p=>String(p.id)===productIdFromPath(window.location.pathname));
  if(match)setChosen(match as PreviewProduct);
 }
},[page,chosen,items,shopifyItems]);
const openProduct=(p:PreviewProduct)=>{setChosen(p);setChosenSize('');setChosenQty(1);navigate('/products/'+encodeURIComponent(String(p.id)))};

const addSelected=()=>{
 if(!chosen)return;
 if(!chosenSize){say('Please choose a size');return;}
 const product=chosen;
 const start=document.querySelector('.product-modal-photo')?.getBoundingClientRect();
 const end=document.querySelector('.cart-pill')?.getBoundingClientRect();
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 // The header scrolls away on long product pages: never fly to an off-screen cart.
 // If the real cart is visible, land on it; otherwise show an on-screen floating trolley.
 const cartVisible=!!end&&end.top>=0&&end.bottom<=window.innerHeight&&end.left>=0&&end.right<=window.innerWidth;
 const targetX=cartVisible&&end?end.left+end.width/2:window.innerWidth-54;
 const targetY=cartVisible&&end?end.top+end.height/2:56;
 const quantity=Math.max(1,Math.min(10,chosenQty));
 setCart(a=>[...a,...Array(quantity).fill(product.id)]);
 setCartLines(a=>{
   const existing=a.findIndex(x=>String(x.id)===String(product.id)&&x.size===chosenSize);
   if(existing<0)return [...a,{id:product.id,name:product.name,price:product.price,size:chosenSize,quantity}];
   return a.map((x,i)=>i===existing?{...x,quantity:x.quantity+quantity}:x);
 });
 if(start&&!reduced){
   const left=start.left+start.width/2-44;
   const top=start.top+start.height/2-44;
   setFlyingItem({product,left,top,dx:targetX-44-left,dy:targetY-44-top,targetX,targetY});
 }
 if(page!=='product')setChosen(null);
 const finish=()=>{
   setFlyingItem(null);
   setCartBounce(true);
   setCartOpen(true);
   say('Added to preview cart ♡');
   window.setTimeout(()=>setCartBounce(false),600);
 };
 if(start&&!reduced)window.setTimeout(finish,1900);else finish();
};
const productCard=(p:Product)=><article className="product-card" key={p.id}><div className="product-image"><button className="product-photo-button" onClick={()=>openProduct(p as PreviewProduct)} aria-label={`View ${p.name}`}>{typeof (p as PreviewProduct).spriteIndex==='number'?<span className="product-sprite" style={spriteStyle((p as PreviewProduct).spriteIndex!,p.image)}/>:<img src={p.image} alt={p.name}/>}</button><button className="heart" aria-label={`Wishlist ${p.name}`} onClick={()=>setLikes(a=>a.includes(p.id)?a.filter(x=>x!==p.id):[...a,p.id])}><Heart fill={likes.includes(p.id)?'currentColor':'none'}/></button></div><div className="product-info"><small>{p.category} · {(p as PreviewProduct).ageRange||'Kidswear'}</small><button className="product-name-button" onClick={()=>openProduct(p as PreviewProduct)}><h3>{p.name}</h3></button><b>{cash(p.price)}</b><span className="kiduva-demo-label">Design preview · under ₹500</span><button className="product-add-button" onClick={()=>openProduct(p as PreviewProduct)}><ShoppingBag size={16}/> Choose Size & Add to Cart</button></div></article>;
const [pandasLoaded,setPandasLoaded]=useState(false);
useEffect(()=>{const art=new window.Image();art.onload=()=>setPandasLoaded(true);art.onerror=()=>setPandasLoaded(false);art.src='/kiduva-pandas.webp';},[]);
useEffect(()=>{
 const labels:Record<string,string>={home:'Baby & Kids Clothing | Little Styles. Big Smiles.',shop:category==='All'?'Shop Baby & Kids Clothing':category,collections:'Baby Clothing Collections',product:chosen?.name||'Product Details',about:'About Us',contact:'Contact Us',cart:'Your Shopping Cart',account:'My Account',admin:'Owner Studio'};
 const descriptions:Record<string,string>={home:'Explore KIDUVA.IN baby rompers, frocks, newborn sets and nightwear. Discover lovely styles for your little ones.',shop:category==='All'?'Explore baby and kids clothing collections at KIDUVA.IN.':'Discover '+category.toLowerCase()+' in the KIDUVA.IN collection.',collections:'Browse baby rompers, frocks, newborn sets and nightwear collections.',about:'Learn about KIDUVA.IN and our cheerful baby and kidswear shopping experience.',contact:'Find information about upcoming KIDUVA.IN customer support.',product:chosen?'Explore '+chosen.name+' in the KIDUVA collection preview.':'Explore the KIDUVA collection.'};
 document.title=page==='home'?'KIDUVA.IN – '+labels.home:(labels[page]||'KIDUVA')+' | KIDUVA.IN';
 const meta=(attribute:string,key:string,value:string)=>{
   let el=document.head.querySelector<HTMLMetaElement>('meta['+attribute+'="'+key+'"]');
   if(!el){el=document.createElement('meta');el.setAttribute(attribute,key);document.head.appendChild(el);}
   el.content=value;
 };
 const description=descriptions[page]||'KIDUVA.IN – Little Styles. Big Smiles.';
 meta('name','description',description);
 meta('property','og:title',document.title);
 meta('property','og:description',description);
 const url='https://www.kiduva.in'+window.location.pathname;
 meta('property','og:url',url);
 let canonical=document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
 if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.appendChild(canonical);}
 canonical.href=url;
 meta('name','robots',['admin','cart','account','product'].includes(page)?'noindex, follow':'index, follow');
},[page,category,chosen]);
const pandaNames=['Girl shopping panda','Girl peek-a-boo panda','Girl heart panda','Girl sleepy panda','Girl waving panda','Boy shopping panda','Boy peek-a-boo panda','Boy heart panda','Boy sleepy panda','Boy waving panda'];
const pandaSticker=(index:number,extraClass='')=>pandasLoaded?<span className={`kiduva-panda kiduva-panda-${index} ${extraClass}`} role="img" aria-label={pandaNames[index]} key={index}><span className="panda-fallback" aria-hidden="true">🐼</span><span className="panda-sprite" aria-hidden="true" style={{backgroundPosition:`${(index%5)*25}% ${index<5?0:100}%`}}/></span>:null;
return <>
{splashPhase!=='done'&&<div className={`kiduva-splash ${splashPhase==='exit'?'kiduva-splash--exit':''}`} role="status" aria-label="Welcome to KIDUVA">
  <div className="kiduva-splash-inner">
    <span className="kiduva-splash-sparkle kiduva-splash-sparkle-one" aria-hidden="true">✦</span>
    <span className="kiduva-splash-sparkle kiduva-splash-sparkle-two" aria-hidden="true">✧</span>
    <img className="kiduva-splash-logo" src="/kiduva-new-logo.webp" alt="KIDUVA.IN — Little Joys, Lovely Styles" onError={e=>{e.currentTarget.src="/kiduva-logo-transparent.png"}}/>
    <span className="kiduva-splash-sparkle kiduva-splash-sparkle-three" aria-hidden="true">✦</span>
    <span className="kiduva-splash-sparkle kiduva-splash-sparkle-four" aria-hidden="true">✧</span>
  </div>
</div>}
{flyingItem&&<div className="kiduva-cart-landing" style={{left:flyingItem.targetX,top:flyingItem.targetY}} aria-hidden="true"><img src="/kiduva-cart-animation.svg" alt=""/><span>✦</span></div>}
{flyingItem&&<div className="kiduva-flying-product" style={{left:flyingItem.left,top:flyingItem.top,'--fly-dx':`${flyingItem.dx}px`,'--fly-dy':`${flyingItem.dy}px`,'--fly-mid-x':`${flyingItem.dx*.28}px`,'--fly-mid-y':`${flyingItem.dy*.22-72}px`,'--fly-late-x':`${flyingItem.dx*.76}px`,'--fly-late-y':`${flyingItem.dy*.74-32}px`} as React.CSSProperties} aria-hidden="true">
  {typeof flyingItem.product.spriteIndex==='number'?<span className="product-sprite" style={spriteStyle(flyingItem.product.spriteIndex,flyingItem.product.image)}/>:<img src={flyingItem.product.image} alt=""/>}
  <span className="kiduva-fly-star">✦</span>
</div>}
<div className="app"><div className="topline">✿ KIDUVA PREVIEW · SAMPLE DATA ONLY · SHOPIFY INTEGRATION PENDING ✿</div>{page!=='admin'?<><div className="announcement">✦ Little Star Big Smiles · Discover lovely little styles ✦</div><header className="header"><button className="hamb" aria-label="Browse categories" onClick={()=>navigate('/shop')}>☰</button><button className="logo" onClick={()=>navigate('/')} aria-label="KIDUVA home"><img className="official-logo" src="/kiduva-new-logo.webp" alt="KIDUVA.IN — Little Joys, Lovely Styles" onError={e=>{if(!e.currentTarget.src.endsWith("/kiduva-logo-transparent.png")){e.currentTarget.src="/kiduva-logo-transparent.png";return;}e.currentTarget.style.display="none";e.currentTarget.nextElementSibling?.classList.remove("logo-fallback-hidden")}}/><span className="logo-fallback logo-fallback-hidden"><span className="brand-name"><span className="brand-k">K</span>iduva<span className="brand-dot">.in</span></span><small>Little Joys, Lovely Styles</small></span></button><nav aria-label="Main navigation"><button onClick={()=>navigate('/')}>Home</button><button onClick={()=>navigate('/shop')}>Shop All</button><button onClick={()=>navigate('/collections')}>Categories</button><button onClick={()=>navigate('/about')}>About Us</button><button onClick={()=>navigate('/contact')}>Contact</button></nav><div className="headtools"><label><Search/><input placeholder="Find something cute..." value={query} onChange={e=>{setQuery(e.target.value);if(page!=='shop')navigate('/shop')}}/></label><button onClick={()=>navigate('/account')}><UserRound/></button><button className={`cart-pill ${cartBounce?'cart-pill--bounce':''}`} onClick={()=>navigate('/cart')}><ShoppingBag/><span>Cart</span><i>{cartLines.reduce((n,p)=>n+p.quantity,0)}</i></button></div></header><div className="kiduva-mobile-nav" aria-label="Mobile navigation"><button onClick={()=>navigate('/')}>Home</button><button onClick={()=>navigate('/shop')}>Shop</button><button onClick={()=>navigate('/collections')}>Categories</button><button onClick={()=>navigate('/about')}>About</button><button onClick={()=>navigate('/contact')}>Contact</button><button onClick={()=>navigate('/cart')}>Cart ({cartLines.reduce((n,p)=>n+p.quantity,0)})</button></div>{page==='home'?<><section className="hero reference-hero"><div className="hero-inner"><div className="hero-copy"><small className="hero-chip">New arrivals · Under 5 years</small><h1>Little stars<br/>deserve <em>big<br/>smiles!</em></h1><p>Adorable styles and sweet little outfits for your little ones. Every day deserves a little magic.</p><div className="hero-buttons"><button className="pill" onClick={()=>navigate('/shop')}>Shop Now <ArrowRight size={18}/></button><button className="hero-secondary" onClick={()=>navigate('/shop')}>Explore Collection</button></div></div><div className="hero-art"><img className="kiduva-shopping-panda-hero" src="/kiduva-shopping-panda.webp" alt="KIDUVA yellow-cap shopping panda mascot" loading="lazy"/><span className="hero-star star-one">★</span><span className="hero-star star-two">✦</span><span className="hero-star star-three">★</span><div className="hero-brand-card"><img className="hero-official-logo" src="/kiduva-hero.jpg" alt="KIDUVA.IN children and brand logo" onError={e=>{if(!e.currentTarget.src.endsWith("/kiduva-logo.png"))e.currentTarget.src="/kiduva-logo-transparent.png"}}/><div className="hero-logo-fallback logo-fallback-hidden"><div className="hero-brand-text"><span className="hero-brand-k">K</span>iduva<span className="hero-brand-in">.in</span></div><div className="hero-brand-tagline">Little Joys, Lovely Styles</div></div></div><span className="hero-star star-four">✦</span></div></div></section><div className="trust"><span><ShieldCheck/> Picked with love</span><span><Truck/> Delivery details at checkout</span><span><RotateCcw/> Friendly support</span></div><section className="collection-showcase" id="collection-showcase">{pandaSticker(0,"panda-collection-shopping")}<div className="collection-showcase-inner"><div className="section-title"><div><small>✨ 20 UNIQUE OUTFITS · ALL UNDER ₹500</small><h2>Shop our <em>little collection</em></h2><p>Each outfit has its own product card, price and size selection.</p></div></div><p className="collection-preview-note">Collection preview — 10 boys and 10 girls outfit concepts. Prices are suggested only; actual cotton composition, stock and checkout are not verified.</p><div className="collection-product-grid">{(shopifyItems??items).slice(0,4).map(productCard)}</div><div className="kiduva-home-more"><button className="pill" onClick={()=>navigate('/shop')}>View all outfits <ArrowRight size={17}/></button></div></div></section><section className="section categories-section">{pandaSticker(5,"panda-categories-shopping")}{pandaSticker(8,"panda-categories-sleepy")}<div className="section-title"><div><small>MADE FOR THEIR LITTLE WORLD</small><h2>Little wardrobes, <em>big smiles.</em></h2></div><button onClick={()=>navigate('/collections')}>Explore all →</button></div><section className="kiduva-gender-collections" aria-label="Boys and girls KIDUVA collections"><button type="button" className="kiduva-gender-banner kiduva-gender-girls" onClick={()=>navigate('/collections/girls')} aria-label="Browse girls clothing collection"><img src="/kiduva-girls-banner.webp" onError={e=>{e.currentTarget.style.display='none'}} alt="KIDUVA girls collection with four babies wearing colourful outfits" loading="lazy"/><span className="kiduva-gender-overlay"><strong>Girls Collection</strong><span>Explore 10 lovely looks <ArrowRight size={16}/></span></span></button><button type="button" className="kiduva-gender-banner kiduva-gender-boys" onClick={()=>navigate('/collections/boys')} aria-label="Browse boys clothing collection"><img src="/kiduva-boys-banner.webp" onError={e=>{e.currentTarget.style.display='none'}} alt="KIDUVA boys collection with four children modelling outfits" loading="lazy"/><span className="kiduva-gender-overlay"><strong>Boys Collection</strong><span>Explore 10 playful looks <ArrowRight size={16}/></span></span></button></section><div className="cats">{cats.map((c,i)=><button key={c} onClick={()=>navigate('/collections/'+categorySlug(c))}><span className="category-photo-sprite" style={spriteStyle([4,10,0,15][i],'/kiduva-twenty-outfits.webp')}/><span className="kiduva-cat-copy"><b>{c}</b><small>{['Everyday little loves','Made for twirling','The sweetest beginnings','Dreamy-soft comfort'][i]}</small></span></button>)}</div></section><section className="section blush featured-section">{pandaSticker(2,"panda-featured-heart")}<div className="section-title"><div><small>THE LITTLE FAVOURITES</small><h2>Too cute to <em>choose one!</em></h2></div><button onClick={()=>navigate('/shop')}>Shop all →</button></div><div className="products">{(displayItems.length>4?displayItems.slice(4,8):displayItems.slice(0,4)).map(productCard)}</div></section><section className="why-section" id="why-kiduva">{pandaSticker(7,"panda-why-heart")}<div className="why-inner"><div className="section-title"><div><small>OUR LITTLE PROMISE</small><h2>Why parents love <em>KIDUVA</em></h2></div></div><div className="why-grid"><article><span>♡</span><h3>Thoughtful little styles</h3><p>Playful looks for the moments that matter most.</p></article><article><span>✿</span><h3>Made for little moments</h3><p>Discover outfits for playtime, celebrations and everything between.</p></article><article><span>★</span><h3>Easy to explore</h3><p>Find your little one's next outfit by category.</p></article><article><span>♥</span><h3>Joyful everyday fashion</h3><p>Bright colours and charming designs for growing personalities.</p></article></div><div className="why-cta">{pandaSticker(3,"panda-why-sleepy")}<span>✦ A LITTLE MORE MAGIC ✦</span><h2>Every little star deserves<br/>something special</h2><p>Discover sweet styles for your little one's happy moments.</p><button className="pill" onClick={()=>navigate('/shop')}>Start shopping <ArrowRight size={18}/></button></div></div></section><section className="newsletter"><div className="panda-newsletter-art">{pandaSticker(4)}</div><small>A HAPPY LITTLE HELLO</small><h2>Sprinkle some joy <em>in your inbox.</em></h2><p>New collections, lovely updates and little surprises.</p><form onSubmit={e=>{e.preventDefault();say('Newsletter signup will be connected before launch')}}><input type="email" placeholder="Your email address" required/><button className="pill">Count me in ♡</button></form></section></>:page==='shop'?<main className="kiduva-inner-page kiduva-catalog-page">
 <div className="kiduva-breadcrumb"><button type="button" className="kiduva-back-button" onClick={goBack} aria-label="Go back to previous page"><ArrowLeft size={15}/> Back</button><span className="kiduva-breadcrumb-divider" aria-hidden="true">/</span><button onClick={()=>navigate('/')}>Home</button> / <button onClick={()=>navigate('/collections')}>Collections</button> / {category==='All'?'Shop All':category}</div>
 <div className="kiduva-page-heading"><small>THE KIDUVA COLLECTION</small><h1>{category==='All'?'Shop all little styles':category}</h1><p>20 outfit concepts for boys and girls, each with an example price below ₹500. Actual stock and fabric must be confirmed.</p>{pandaSticker(5,'kiduva-page-panda')}</div>
 <div className="kiduva-filter-bar"><span>{listed.length} outfits</span><div className="filters">{['All','Boys','Girls',...cats].map(c=><button key={c} className={category===c?'chosen':''} onClick={()=>navigate(c==='All'?'/shop':'/collections/'+categorySlug(c))}>{c}</button>)}</div></div>
 <div className="products kiduva-shop-grid">{listed.length?listed.map(productCard):<div className="kiduva-empty-state"><h2>No outfits found</h2><p>Try another category or search term.</p><button className="pill" onClick={()=>{setQuery('');navigate('/shop')}}>View all styles</button></div>}</div>
 <p className="kiduva-preview-note">Collection preview: prices and stock will be verified before launch. Checkout is not yet live.</p>
 </main>:page==='collections'?<main className="kiduva-inner-page">
 <div className="kiduva-breadcrumb"><button type="button" className="kiduva-back-button" onClick={goBack} aria-label="Go back to previous page"><ArrowLeft size={15}/> Back</button><span className="kiduva-breadcrumb-divider" aria-hidden="true">/</span><button onClick={()=>navigate('/')}>Home</button> / Collections</div>
 <div className="kiduva-page-heading"><small>MADE FOR LITTLE MOMENTS</small><h1>Shop by collection</h1><p>Pick a favourite little wardrobe and discover its lovely outfits.</p>{pandaSticker(0,'kiduva-page-panda')}</div>
 <section className="kiduva-gender-collections" aria-label="Boys and girls KIDUVA collections"><button type="button" className="kiduva-gender-banner kiduva-gender-girls" onClick={()=>navigate('/collections/girls')} aria-label="Browse girls clothing collection"><img src="/kiduva-girls-banner.webp" alt="KIDUVA girls collection with four babies wearing colourful outfits" loading="lazy"/><span className="kiduva-gender-overlay"><strong>Girls Collection</strong><span>Explore 10 lovely looks <ArrowRight size={16}/></span></span></button><button type="button" className="kiduva-gender-banner kiduva-gender-boys" onClick={()=>navigate('/collections/boys')} aria-label="Browse boys clothing collection"><img src="/kiduva-boys-banner.webp" alt="KIDUVA boys collection with four children modelling outfits" loading="lazy"/><span className="kiduva-gender-overlay"><strong>Boys Collection</strong><span>Explore 10 playful looks <ArrowRight size={16}/></span></span></button></section><div className="kiduva-category-grid">{cats.map((c,i)=><button className="kiduva-category-card" key={c} onClick={()=>navigate('/collections/'+categorySlug(c))}><span className="category-photo-sprite" style={spriteStyle([4,0,7,8][i])}/><span className="kiduva-category-label"><strong>{c}</strong><small>{(shopifyItems??items).filter(p=>p.category===c).length} styles · Explore collection →</small></span></button>)}</div>
 <div className="kiduva-page-bottom"><button className="pill" onClick={()=>navigate('/shop')}>Browse all outfits <ArrowRight size={18}/></button></div>
 </main>:page==='product'?<main className="kiduva-inner-page kiduva-detail-page">
 <div className="kiduva-breadcrumb"><button type="button" className="kiduva-back-button" onClick={goBack} aria-label="Go back to previous page"><ArrowLeft size={15}/> Back</button><span className="kiduva-breadcrumb-divider" aria-hidden="true">/</span><button onClick={()=>navigate('/')}>Home</button> / <button onClick={()=>navigate('/shop')}>Shop</button> / {chosen?.name||'Product'}</div>
 {chosen?<div className="kiduva-product-layout"><div className="product-modal-photo">{typeof chosen.spriteIndex==='number'?<span className="product-sprite" style={spriteStyle(chosen.spriteIndex,chosen.image)}/>:<img src={chosen.image} alt={chosen.name}/>}</div><div className="product-modal-details kiduva-product-detail-info"><small>♡ KIDUVA COLLECTION</small><h1>{chosen.name}</h1><strong>{cash(chosen.price)}</strong><p>Discover this adorable little look for your loved one. Choose the right size to add it to your bag.</p><p>Choose from 3-month size intervals up to 24 months. Please confirm the outfit's real sizing before ordering.</p><label htmlFor="product-page-size">Choose size</label><select id="product-page-size" value={chosenSize} onChange={e=>setChosenSize(e.target.value)}><option value="">Select a size</option>{kidsSizes.map(size=><option key={size} value={size}>{size}</option>)}</select><div className="kiduva-quantity-row"><span>Quantity</span><div className="kiduva-quantity-control"><button type="button" onClick={()=>setChosenQty(q=>Math.max(1,q-1))} disabled={chosenQty<=1} aria-label="Decrease quantity">−</button><output aria-label="Selected quantity">{chosenQty}</output><button type="button" onClick={()=>setChosenQty(q=>Math.min(10,q+1))} disabled={chosenQty>=10} aria-label="Increase quantity">+</button></div></div><button className="pill modal-add-button" onClick={addSelected}><ShoppingBag size={18}/> Add {chosenQty} to Cart · {cash(chosen.price*chosenQty)}</button><p className="kiduva-preview-note">Product preview only. Real stock, delivery and payment are not connected yet.</p><button className="kiduva-back-link" onClick={()=>navigate('/shop')}>← Continue shopping</button></div></div>:<div className="kiduva-empty-state"><h2>Product not found</h2><p>Let's discover another little favourite.</p><button className="pill" onClick={()=>navigate('/shop')}>Shop outfits</button></div>}
 <div className="kiduva-detail-related"><h2>You may also love</h2><div className="products kiduva-shop-grid">{(shopifyItems??items).filter(p=>String(p.id)!==String(chosen?.id)).slice(0,4).map(productCard)}</div></div>
 </main>:page==='cart'?<main className="kiduva-inner-page kiduva-cart-page">
 <div className="kiduva-breadcrumb"><button type="button" className="kiduva-back-button" onClick={goBack} aria-label="Go back to previous page"><ArrowLeft size={15}/> Back</button><span className="kiduva-breadcrumb-divider" aria-hidden="true">/</span><button onClick={()=>navigate('/')}>Home</button> / Shopping cart</div>
 <div className="kiduva-page-heading"><small>YOUR LITTLE BAG</small><h1>Shopping cart ♡</h1><p>Review the little favourites you've chosen.</p>{pandaSticker(9,'kiduva-page-panda')}</div>
 <div className="kiduva-cart-layout"><section className="kiduva-cart-items">{cartLines.length?cartLines.map((line,i)=><article className="kiduva-cart-item" key={i}><div className="kiduva-cart-item-icon"><ShoppingBag size={27}/></div><div><h3>{line.name}</h3><p>Size: {line.size} · Qty: {line.quantity}</p><button onClick={()=>{setCartLines(a=>a.filter((_,j)=>i!==j));setCart(a=>{let removed=0;return a.filter(id=>{if(String(id)===String(line.id)&&removed<line.quantity){removed++;return false}return true})})}}>Remove item</button></div><strong>{cash(line.price*line.quantity)}</strong></article>):<div className="kiduva-empty-state">{pandaSticker(0)}<h2>Your cart is waiting for little joys!</h2><p>Explore the collection and add an outfit to your bag.</p><button className="pill" onClick={()=>navigate('/shop')}>Start shopping</button></div>}</section><aside className="kiduva-cart-summary"><h2>Order summary</h2><p><span>Items</span><strong>{cartLines.reduce((n,p)=>n+p.quantity,0)}</strong></p><p><span>Subtotal</span><strong>{cash(cartLines.reduce((sum,p)=>sum+p.price*p.quantity,0))}</strong></p><p className="kiduva-cart-warning">Shipping, taxes and final availability will be calculated when checkout is connected.</p><button className="pill" disabled>Checkout coming soon</button><button className="kiduva-back-link" onClick={()=>navigate('/shop')}>Continue shopping →</button></aside></div>
 </main>:page==='about'?<main className="kiduva-inner-page">
 <div className="kiduva-breadcrumb"><button type="button" className="kiduva-back-button" onClick={goBack} aria-label="Go back to previous page"><ArrowLeft size={15}/> Back</button><span className="kiduva-breadcrumb-divider" aria-hidden="true">/</span><button onClick={()=>navigate('/')}>Home</button> / About us</div>
 <div className="kiduva-page-heading"><small>OUR LITTLE WORLD</small><h1>About KIDUVA.IN</h1><p>Little Joys, Lovely Styles — a cheerful space for baby and kidswear.</p>{pandaSticker(2,'kiduva-page-panda')}</div>
 <div className="kiduva-about-layout"><div className="kiduva-about-logo"><img src="/kiduva-new-logo.webp" alt="KIDUVA.IN official logo" onError={e=>{e.currentTarget.src="/kiduva-logo-transparent.png"}}/>{pandaSticker(7)}</div><div><h2>Little stars deserve big smiles</h2><p>KIDUVA is a kidswear shopping experience focused on cheerful styles for little ones. Explore our current boys and girls clothing design concepts in one sweet place.</p><p>We're building a simple, friendly online experience where families can discover lovely looks with ease.</p><button className="pill" onClick={()=>navigate('/collections')}>Explore our collections <ArrowRight size={17}/></button></div></div>
 </main>:page==='contact'?<main className="kiduva-inner-page">
 <div className="kiduva-breadcrumb"><button type="button" className="kiduva-back-button" onClick={goBack} aria-label="Go back to previous page"><ArrowLeft size={15}/> Back</button><span className="kiduva-breadcrumb-divider" aria-hidden="true">/</span><button onClick={()=>navigate('/')}>Home</button> / Contact us</div>
 <div className="kiduva-page-heading"><small>SAY HELLO</small><h1>We'd love to hear from you</h1><p>Questions about little styles? Our contact experience is being prepared.</p>{pandaSticker(4,'kiduva-page-panda')}</div>
 <div className="kiduva-contact-layout"><div><h2>Get in touch ♡</h2><p>We're preparing official KIDUVA support channels before launch. This contact form is a design preview and doesn't send messages yet.</p><div className="kiduva-contact-fact"><Heart size={21}/> Little Joys, Lovely Styles</div><div className="kiduva-contact-fact"><ShoppingBag size={21}/> Kidswear collections and order support coming soon</div></div><form className="kiduva-contact-form" onSubmit={e=>{e.preventDefault();say('Contact form preview only — sending will be enabled before launch')}}><label>Your name<input type="text" required placeholder="Enter your name"/></label><label>Email address<input type="email" required placeholder="you@example.com"/></label><label>Message<textarea rows={5} required placeholder="How can we help?"/></label><button className="pill">Preview message</button><small>Messages are not sent or saved yet.</small></form></div>
 </main>:page==='account'?<main className="kiduva-inner-page">
 <div className="kiduva-breadcrumb"><button type="button" className="kiduva-back-button" onClick={goBack} aria-label="Go back to previous page"><ArrowLeft size={15}/> Back</button><span className="kiduva-breadcrumb-divider" aria-hidden="true">/</span><button onClick={()=>navigate('/')}>Home</button> / My account</div>
 <div className="kiduva-page-heading"><small>HELLO, LITTLE STAR</small><h1>My account</h1><p>Customer login, saved addresses and orders are coming in the next backend phase.</p>{pandaSticker(1,'kiduva-page-panda')}</div>
 <div className="kiduva-account-preview"><UserRound size={48}/><h2>Your KIDUVA account is coming soon</h2><p>No demo login or fake orders are shown. Secure accounts will be added with the backend.</p><button className="pill" onClick={()=>navigate('/shop')}>Explore the collection</button></div>
 </main>:<main className="kiduva-inner-page"><div className="kiduva-empty-state"><h1>Page not found</h1><button className="pill" onClick={()=>navigate('/')}>Return home</button></div></main>}<footer><div className="footer-brand-lockup"><div className="logo light"><img className="official-logo" src="/kiduva-new-logo.webp" alt="KIDUVA.IN — Little Joys, Lovely Styles" onError={e=>{if(!e.currentTarget.src.endsWith("/kiduva-logo-transparent.png")){e.currentTarget.src="/kiduva-logo-transparent.png";return;}e.currentTarget.style.display="none";e.currentTarget.nextElementSibling?.classList.remove("logo-fallback-hidden")}}/><span className="logo-fallback logo-fallback-hidden"><span className="brand-name"><span className="brand-k">K</span>iduva<span className="brand-dot">.in</span></span><small>Little Joys, Lovely Styles</small></span></div></div><div><button onClick={()=>navigate('/shop')}>Shop all</button><button onClick={()=>navigate('/contact')}>Contact</button><button onClick={()=>navigate('/about')}>About us</button></div><button className="admin-link" onClick={()=>navigate('/admin')}>Owner studio ↗</button><div className="footer-panda-pair">{pandaSticker(9)}</div><small>© 2026 KIDUVA.IN · Preview experience</small></footer></>:<main className="admin"><header className="admin-head"><div><small>KIDUVA OWNER STUDIO</small><h1>{tab}</h1></div><span className="sample">● {adminAuthenticated?"SHOPIFY ADMIN":demoAuthenticated?"DEMO ADMIN":"ADMIN LOGIN"}</span></header><div className="warning"><Sparkles/> Demo mode: product changes are stored only in this browser for preview; they are not public Shopify inventory. Real store changes require secure Shopify administrator sign-in.</div><div className="admin-grid"><aside className="side"><div className="side-logo"><img className="side-official-logo" src="/kiduva-new-logo.webp" alt="KIDUVA.IN — Little Joys, Lovely Styles" onError={e=>{e.currentTarget.src="/kiduva-logo-transparent.png"}} /><small>OWNER STUDIO</small></div>{[['Overview',LayoutDashboard],['Products',Package],['Inventory',Boxes],['Orders',ClipboardList],['Customers',Users],['Discounts',Tags],['Content',ImagePlus],['Reports',BarChart3],['Settings',Settings]].map(([n,I])=><button className={tab===n?'active':''} onClick={()=>setTab(n as string)}><I size={17}/>{n as string}</button>)}<button className="return" onClick={()=>navigate('/')}><ExternalLink/> View storefront</button>{demoAuthenticated&&<button className="admin-signout" onClick={exitDemo}>Lock admin</button>}</aside><section className="admin-body">{!adminAuthenticated&&!demoAuthenticated?<div className="panel coming admin-login-panel"><div className="admin-login-icon"><Package size={28}/></div><h2>Welcome to KIDUVA Admin 💙</h2><p>Enter the preview password to add, edit and remove products on this browser. This demo does not update Shopify.</p><label htmlFor="owner-password">Admin preview password</label><input id="owner-password" type="password" autoComplete="off" placeholder="Enter password" value={adminPassword} onChange={e=>setAdminPassword(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')enterDemo()}}/><button className="pill" onClick={enterDemo}>Open Admin Dashboard <ArrowRight size={17}/></button>{adminError&&<p role="alert">{adminError}</p>}<div className="shopify-login-area"><small>For live Shopify product management, configure server-side administrator credentials first.</small><button type="button" disabled={adminLoading} onClick={login}>Sign in to Shopify admin instead</button></div></div>:tab==='Overview'?<><div className="welcome"><div><h2>Hey there, store superstar! ✿</h2><p>A tiny snapshot of your KIDUVA preview.</p></div><button className="pill" onClick={create}><Plus/> Create product</button></div><div className="stats">{[['Products',displayItems.length],['Total stock',stock],['Low stock',low],['Out of stock',empty]].map(([a,b])=><div><small>{a}</small><strong>{b}</strong><span>Sample data</span></div>)}</div><div className="panel"><div className="panel-title"><h3>Your little product shelf</h3><button onClick={()=>setTab('Products')}>Manage all →</button></div>{displayItems.slice(0,5).map(p=><div className="inventory-row"><img src={p.image}/><b>{p.name}<small>{p.sku}</small></b><strong>{p.stock} pcs</strong><span className={p.stock===0?'out':p.stock<=5?'low':'good'}>{p.stock===0?'Out of stock':p.stock<=5?'Low stock':'In stock'}</span><button onClick={()=>editItem(p)}><Pencil/></button></div>)}</div></>:tab==='Products'||tab==='Inventory'?<div className="panel"><div className="panel-title"><div><h3>{tab==='Products'?'Your product collection':'Stock room'}</h3><small>Create, update, remove and replenish products.</small></div><button className="pill" onClick={create}><Plus/> Add product</button></div><label className="admin-search"><Search/><input placeholder="Search product or SKU..." value={search} onChange={e=>setSearch(e.target.value)}/></label><div className="table-wrap"><table><thead><tr><th>PRODUCT</th><th>SKU</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{displayItems.filter(p=>(p.name+p.sku).toLowerCase().includes(search.toLowerCase())).map(p=><tr><td><div className="prod-cell"><img src={p.image}/><b>{p.name}</b></div></td><td>{p.sku}</td><td>{cash(p.price)}</td><td><b>{p.stock}</b></td><td><span className={p.stock===0?'out':p.stock<=5?'low':'good'}>{p.stock===0?'Out of stock':p.stock<=5?'Low stock':'In stock'}</span></td><td><div className="actions"><button title="Edit" onClick={()=>editItem(p)}><Pencil/></button><button title="Adjust stock" onClick={()=>{setAdjust(p);setDelta('')}}><Boxes/></button><button title="Delete" onClick={async()=>{if(!window.confirm('Delete '+p.name+'? This cannot be undone.'))return;if(adminAuthenticated){try{await api('/api/admin/products',{method:'DELETE',body:JSON.stringify({id:p.id})});await loadShopify();say('Deleted from Shopify')}catch(e){say(String(e))}}else{setItems(a=>a.filter(x=>x.id!==p.id));say('Sample product deleted')}}}><Trash2/></button></div></td></tr>)}</tbody></table></div>{adjust&&<div className="adjust"><b>{adjust.name}</b><small>Current sample stock: {adjust.stock}. Enter + to add or - to remove.</small>{adminAuthenticated&&<select value={selectedLocation} onChange={e=>setSelectedLocation(e.target.value)}>{locations.map(l=><option value={l.id}>{l.name}</option>)}</select>}<input value={delta} onChange={e=>setDelta(e.target.value)} placeholder="e.g. +30 or -5"/><button className="pill" onClick={saveStock}>Save stock</button><button onClick={()=>setAdjust(null)}>Cancel</button></div>}</div>:<div className="panel coming"><Sparkles/><h2>{tab} is coming next!</h2><p>This module will be connected to real Shopify data during integration. No sample orders, customer records or sales are presented as real.</p><span className="sample">INTEGRATION PENDING</span></div>}</section></div></main>}
{chosen&&page!=='product'&&<div className="product-modal-backdrop" role="presentation" onClick={()=>setChosen(null)}><section className="product-modal" role="dialog" aria-modal="true" aria-label={chosen.name} onClick={e=>e.stopPropagation()}><button className="product-modal-close" aria-label="Close product" onClick={()=>setChosen(null)}><X size={22}/></button><div className="product-modal-photo">{typeof chosen.spriteIndex==='number'?<span className="product-sprite" style={spriteStyle(chosen.spriteIndex,chosen.image)}/>:<img src={chosen.image} alt={chosen.name}/>}</div><div className="product-modal-details"><small>♡ KIDUVA COLLECTION PREVIEW</small><h2>{chosen.name}</h2><strong>{cash(chosen.price)}</strong><p>Choose from 3-month size intervals up to 24 months. Size availability requires confirmation before launch.</p><label htmlFor="size-choice">Choose size</label><select id="size-choice" value={chosenSize} onChange={e=>setChosenSize(e.target.value)}><option value="">Select a size</option>{kidsSizes.map(size=><option key={size} value={size}>{size}</option>)}</select><div className="kiduva-quantity-row"><span>Quantity</span><div className="kiduva-quantity-control"><button type="button" onClick={()=>setChosenQty(q=>Math.max(1,q-1))} disabled={chosenQty<=1} aria-label="Decrease quantity">−</button><output aria-label="Selected quantity">{chosenQty}</output><button type="button" onClick={()=>setChosenQty(q=>Math.min(10,q+1))} disabled={chosenQty>=10} aria-label="Increase quantity">+</button></div></div><button className="pill modal-add-button" onClick={addSelected}><ShoppingBag size={18}/> Add {chosenQty} to Cart · {cash(chosen.price*chosenQty)}</button><small>Demo cart only. No real order or payment is created.</small></div></section></div>}{cartOpen&&<div className="cart-overlay" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Your shopping bag" onClick={e=>e.stopPropagation()}><div className="cart-title"><h2>Your little bag ♡</h2><button onClick={()=>setCartOpen(false)} aria-label="Close bag"><X/></button></div><div className="kiduva-cart-illustration"><img src="/kiduva-cart-animation.svg" alt="KIDUVA branded shopping trolley"/><span className="kiduva-cart-sparkle" aria-hidden="true">✦</span></div><p className="cart-sample-note">Preview cart only — checkout is not connected.</p>{cartLines.length?cartLines.map((line,i)=><div className="cart-line" key={i}><div><b>{line.name}</b><small>{line.size} · Qty: {line.quantity}</small></div><strong>{cash(line.price*line.quantity)}</strong><button aria-label={`Remove ${line.name}`} onClick={()=>{setCartLines(a=>a.filter((_,j)=>i!==j));setCart(a=>{let removed=0;return a.filter(id=>{if(String(id)===String(line.id)&&removed<line.quantity){removed++;return false}return true})})}}><X size={16}/></button></div>):<div className="panda-cart-empty">{pandaSticker(0)}<p>Your bag is empty. Let's find a little favourite!</p></div>}<div className="cart-total"><b>Preview subtotal</b><b>{cash(cartLines.reduce((sum,x)=>sum+x.price*x.quantity,0))}</b></div><button className="kiduva-cart-drawer-link" onClick={()=>navigate('/cart')}>View full cart →</button><button className="pill" disabled>Checkout available after Shopify connection</button></aside></div>}<SmartAssistant hidden={page==='admin'} products={(shopifyItems??items).map(p=>({id:p.id,name:p.name,category:p.category,price:p.price,stock:p.stock,ageRange:(p as PreviewProduct).ageRange}))} onProduct={id=>{const product=(shopifyItems??items).find(p=>String(p.id)===String(id));if(product)openProduct(product as PreviewProduct)}} onShop={()=>navigate('/shop')}/>
{toast&&<div className="toast">{toast}</div>}{modal&&<div className="modal-bg" onClick={()=>setModal(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setModal(false)}><X/></button><small>KIDUVA PRODUCT WORKSPACE</small><h2>{edit?'Update your little favourite':'Add a new little favourite'} ♡</h2><p>Sample preview only — no Shopify product is created.</p><label>Product name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Little Cloud Romper"/></label><div className="two"><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{cats.map(c=><option>{c}</option>)}</select></label><label>SKU<input value={form.sku} onChange={e=>setForm({...form,sku:e.target.value})} placeholder="KDV-001"/></label></div><div className="three"><label>Price ₹<input type="number" min="1" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label><label>Stock<input type="number" min="0" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/></label></div><label>Description<textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><label>Product image URL<input value={form.image} onChange={e=>setForm({...form,image:e.target.value})} placeholder="Paste image URL (optional)"/></label><div className="upload-note"><ImagePlus/> Secure image upload will be added with media storage.</div><div className="modal-actions"><button onClick={()=>setModal(false)}>Cancel</button><button className="pill" onClick={save}><CheckCircle2/>{edit?'Save changes':'Create product'}</button></div></div></div>}</div></>}
