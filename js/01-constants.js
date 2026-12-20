// ===============================================
// 1. CONSTANTS -- must be declared before any let
// ===============================================

const TX = {
  en:{
    appTitle:'Bajeti Yanga',appSub:'Know where your Kwacha goes',
    home:'Home',log:'Log',hist:'History',sum:'Summary',mgr:'Manage',stg:'Settings',
    cap:'Monthly Cap',spent:'Spent',left:'Left',income:'Income',expense:'Expense',
    entries:'Entries',monthlyBudget:'monthly budget',chipItems:'items',
    recent:'Recent Transactions',viewAll:'View All',noPurchases:'No entries yet.',tapLog:'Tap + to add one.',
    logTitle:'Log Entry',selItem:'Select Item',selUser:'Who?',
    date:'Date',time:'Time',qty:'Qty',unit:'Unit',amount:'Amount (MK)',notes:'Notes',
    save:'Save',saved:'Saved',allEntries:'All Entries',all:'All',editP:'Edit',del:'Delete',
    confirmDel:'Delete this entry?',deleted:'Deleted',updated:'Updated',
    sumTitle:'Monthly Summary',budget:'Budget',ok:'OK',near:'Near',over:'Over',none:'--',total:'TOTAL',
    overallCap:'Overall Monthly Cap (MK)',members:'Household Members',
    editUser:'Edit Member',addMember:'Add Member',memberName:'Name',
    itemsLbl:'Items & Budgets',addItem:'Add New Item',
    iname:'Item name',ibudget:'Budget (MK)',add:'Add',mbudget:'Monthly Budget (MK)',cancel:'Cancel',
    itemAdded:'Item added',budgetUpdated:'Budget updated',itemDeleted:'Item removed',nameUpdated:'Updated',
    confirmDelItem:'Delete item?',confirmDelMember:'Remove member?',
    switchUser:'Switch User',householdCode:'Household Code',
    copyCode:'Copy',shareWA:'WhatsApp',codeCopied:'Code copied!',
    logout:'Sign Out',confirmLogout:'Sign out of this device?',
    sortCat:'Categories',sortAZ:'A-Z',sortOver:'Over Budget',sortSpend:'Top Spend',
    searchPurchases:'Search...',quickPick:'Quick Pick',
    goals:'Savings Goals',addGoal:'Add Goal',goalName:'Goal name',
    goalTarget:'Target (MK)',goalSaved:'Saved so far (MK)',topup:'Top Up',noGoals:'No savings goals yet.',
    pinSetup:'Set a 4-digit PIN',pinChange:'Change PIN',pinRemove:'Remove PIN',
    pinOff:'PIN disabled',pinOn:'PIN enabled',exportCSV:'Export to CSV',
    recurring:'Recurring',recurrYes:'Mark as recurring',
    billTracker:'Bill Tracker',addBill:'Add Bill',editBillT:'Edit Bill',billName:'Bill Name',billNamePH:'e.g. ESCOM, Water, Rent',
    iconLbl:'Icon',amountMKLbl:'Amount (MK)',dueDateLbl:'Due Date',dueLbl:'Due',todayLbl:'Today!',overdueLbl:'Overdue!',daysLeftLbl:'d left',
    noBillsYet:'No bills tracked yet.',noBillsSub:'Add rent, ESCOM, water. Never miss a due date.',
    billAdded:'Bill added!',billUpdated:'Bill updated!',billRemoved:'Bill removed.',removeBillQ:'Remove',removeBillQ2:'from your bill tracker?',
    billsDueSoon:'Bills due soon',fillAllFields:'Fill all fields.',
    markPaid:'Mark Paid',confirmMarkPaid:'Mark as paid?',confirmMarkPaidSub:'This logs an expense and moves the due date forward one month.',billPaidToast:'Bill marked as paid!',
    units:['kg','g','litres','ml','pieces','packets','bundles','bags','bottles','bars'],
    months:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    cats:{Food:'Food',Household:'Household',Transport:'Transport',Personal:'Personal',Other:'Other'},
    incomeSources:{salary:'Salary / Income',business:'Business Income',farm:'Farm Income',other:'Other Income'}
  },
  cw:{
    appTitle:'Bajeti Yanga',appSub:'Dziwani komwe Kwacha yanu imapita',
    home:'Pakhomo',log:'Zolowetsa',hist:'Mbiri',sum:'Chidule',mgr:'Kasamalidwe',stg:'Zokhazikitsa',
    cap:'Malire a Mwezi',spent:'Zotuluka',left:'Zotsala',income:'Ndalama Zolowa',expense:'Ndalama Zotuluka',
    entries:'Zolembedwa',monthlyBudget:'bajeti ya mwezi',chipItems:'zinthu',
    recent:'Zochitika zaposachedwa',viewAll:'Onani Zonse',noPurchases:'Palibe cholemba chilichonse.',tapLog:'Dinani + kuti mulowetse.',
    logTitle:'Lowetsani zomwe mwachita',selItem:'Sankhani Chinthu',selUser:'Ndani akugula?',
    date:'Tsiku',time:'Nthawi',qty:'Kuchuluka',unit:'Mulingo',amount:'Ndalama (MK)',notes:'Zolemba',
    save:'Sungani',saved:'Yasungidwa',allEntries:'Zolemba Zonse',all:'Zonse',editP:'Sinthani',del:'Chotsani',
    confirmDel:'Mukufuna kuchotsa cholemba ichi?',deleted:'Chachotsedwa',updated:'Chasinthidwa',
    sumTitle:'Chidule cha Mwezi',budget:'Bajeti',ok:'Chabwino',near:'Pafupi Kumalizika',over:'Yapitirira Bajeti',none:'--',total:'CHIWERENGERO CHONSE',
    overallCap:'Malire Onse a Mwezi (MK)',members:'Anthu a Nyumbayi',
    editUser:'Sinthani Munthu',addMember:'Onjezani Munthu Watsopano',memberName:'Dzina',
    itemsLbl:'Zinthu ndi Bajeti',addItem:'Onjezerani Chinthu Chatsopano',
    iname:'Dzina la chinthu',ibudget:'Bajeti (MK)',add:'Onjezani',mbudget:'Bajeti ya Mwezi (MK)',cancel:'Letsani',
    itemAdded:'Chinthu chaonjezeledwa',budgetUpdated:'Bajeti yasinthidwa',itemDeleted:'Chinthu chachotsedwa',nameUpdated:'Dzina lasinthidwa',
    confirmDelItem:'Mukufuna kuchotsa chinthu?',confirmDelMember:'Mukufuna kuchotsa munthuyu?',
    switchUser:'Sinthani Munthu',householdCode:'Kodi ya Nyumba',
    copyCode:'Kopelani',shareWA:'WhatsApp',codeCopied:'Kodi yakopedwa!',
    logout:'Tulukani',confirmLogout:'Mukufuna kutuluka?',
    sortCat:'Mtundu wa Zinthu',sortAZ:'Dongosolo A-Z',sortOver:'Zapitirira Bajeti',sortSpend:'Zotuluka Zambiri',
    searchPurchases:'Fufuzani pa zolemba...',quickPick:'Sankhani Msanga',
    goals:'Zolinga Zosungira',addGoal:'Onjezani Cholinga Chatsopano',goalName:'Dzina la cholinga',
    goalTarget:'Ndalama Yofuna Kusungira (MK)',goalSaved:'Ndalama Yosungidwa (MK)',topup:'Onjezani',noGoals:'Mulibe zolinga zosungira.',
    pinSetup:'Ikani PIN ya manambala 4',pinChange:'Sinthani PIN',pinRemove:'Chotsani PIN',
    pinOff:'PIN yachotsedwa',pinOn:'PIN yapangidwa',exportCSV:'Tsitsani CSV',
    recurring:'Kubwerezabwereza',recurrYes:'Chongani ngati chobwerezabwereza',
    billTracker:'Zolipira',addBill:'Onjezani Bili',editBillT:'Sinthani Bili',billName:'Dzina la Bili',billNamePH:'Mwachitsanzo: ESCOM, Madzi, Lenti',
    iconLbl:'Aikoni',amountMKLbl:'Ndalama (MK)',dueDateLbl:'Tsiku Lolipira',dueLbl:'Kulipira pa',todayLbl:'Lero!',overdueLbl:'Yachedwa!',daysLeftLbl:'masiku otsala',
    noBillsYet:'Palibe bili yolembedwa.',noBillsSub:'Onjezani lenti, ESCOM, madzi. Osaiwala tsiku lolipira.',
    billAdded:'Bili yaonjezedwa!',billUpdated:'Bili yasinthidwa!',billRemoved:'Bili yachotsedwa.',removeBillQ:'Mukufuna kuchotsa',removeBillQ2:'pa mabili anu?',
    billsDueSoon:'Mabili oyandikira',fillAllFields:'Lowetsani zonse zofunika.',
    markPaid:'Lembani Kuti Yalipidwa',confirmMarkPaid:'Mukufuna kulemba kuti bili yalipidwa?',confirmMarkPaidSub:'Izi zidzalembedwa ngati ndalama zotuluka ndipo tsiku lolipira lidzasunthira mwezi wotsatira.',billPaidToast:'Bili yalembedwa ngati yolipidwa!',
    units:['kg','g','malita','ml','mapisi','mapaketi','mitolo','matumba','mabotolo','mabar'],
    months:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    cats:{Food:'Chakudya',Household:'Zapakhomo',Transport:'Mayendedwe',Personal:'Zaumwini',Other:'Zina'},incomeSources:{salary:'Malipiro / Ndalama',business:'Ndalama za Bizinesi',farm:'Ndalama za Ulimi',other:'Ndalama Zina'},itemNames:{'Tomatoes':'Tomato','Onions':'Anyezi','Maize Flour (Ufa)':'Ufa','Cooking Oil':'Mafuta a Kuphikira','Sugar':'Shuga','Salt':'Mchere','Soap (bar)':'Sopo','Washing Powder':'Poda Yosambira','Rice':'Mpunga','Beans (Nyemba)':'Nyemba','Potatoes':'Mbatata','Cabbage':'Kabichi','Chicken':'Nkhuku','Fish (Nsomba)':'Nsomba','Bread':'Buledi','Milk':'Mkaka','Tea Leaves':'Tiyi','Charcoal':'Makala','Toilet Paper':'Pepala la Chimbudzi','Matches/Candles':'Machesi/Makandulo','Bathing Soap':'Sopo Wosamba','Toothpaste':'Mafuta a Galimoto a Mano','Airtime / Data':'Airtime/Data','Transport':'Mayendedwe','Fuel':'Mafuta a Galimoto','Electricity':'Magetsi','Rent':'Lenti','Diapers':'Matewera','Money Sent':'Ndalama Zotumizidwa','School Fees':'Ndalama za Sukulu','Other':'Zina'}
  }
};

const DEF_ITEMS = [
  {name:'Tomatoes',budget:15000},{name:'Onions',budget:8000},
  {name:'Maize Flour (Ufa)',budget:35000},{name:'Cooking Oil',budget:20000},
  {name:'Sugar',budget:12000},{name:'Salt',budget:2000},
  {name:'Soap (bar)',budget:6000},{name:'Washing Powder',budget:8000},
  {name:'Rice',budget:18000},{name:'Beans (Nyemba)',budget:10000},
  {name:'Potatoes',budget:9000},{name:'Cabbage',budget:5000},
  {name:'Chicken',budget:25000},{name:'Fish (Nsomba)',budget:12000},
  {name:'Bread',budget:8000},{name:'Milk',budget:10000},
  {name:'Tea Leaves',budget:4000},{name:'Charcoal',budget:20000},
  {name:'Toilet Paper',budget:5000},{name:'Matches/Candles',budget:2000},
  {name:'Bathing Soap',budget:4000},{name:'Toothpaste',budget:3500},
  {name:'Airtime / Data',budget:15000},{name:'Transport',budget:20000},
  {name:'Fuel',budget:25000},{name:'Electricity',budget:18000},{name:'Rent',budget:80000},{name:'Diapers',budget:12000},{name:'Money Sent',budget:20000},{name:'School Fees',budget:35000},{name:'Other',budget:15000}
];
const DEF_USERS = [
  {id:'u1',name:'Person 1',color:'#176B78'},
  {id:'u2',name:'Person 2',color:'#E91E63'}
];
const DEF_CFG = {items:DEF_ITEMS,users:DEF_USERS,overallBudget:400000,goals:[],salaryDay:0};

// One line icon, same look as the others in ITEM_ICONS (the food and household items used to be emoji).
const _ic = (n, c) => '<i data-lucide="' + n + '" style="width:18px;height:18px;color:' + c + ';vertical-align:middle"></i>';
const ITEM_ICONS = {
  'Tomatoes':_ic('apple','#E53935'),'Onions':_ic('salad','#9C6B30'),'Maize Flour (Ufa)':_ic('wheat','#F9A825'),
  'Cooking Oil':'<i data-lucide="droplet" style="width:18px;height:18px;color:#F9A825;vertical-align:middle"></i>',
  'Sugar':'<i data-lucide="package" style="width:18px;height:18px;color:#42A5F5;vertical-align:middle"></i>',
  'Salt':_ic('cooking-pot','#78909C'),'Soap (bar)':_ic('sparkles','#26A69A'),'Washing Powder':_ic('washing-machine','#1E88E5'),
  'Rice':_ic('soup','#8D6E63'),'Beans (Nyemba)':_ic('bean','#8D6E63'),'Potatoes':_ic('carrot','#A1887F'),'Cabbage':_ic('leafy-green','#43A047'),
  'Chicken':_ic('drumstick','#EF6C00'),'Fish (Nsomba)':_ic('fish','#1E88E5'),'Bread':_ic('croissant','#E09F3E'),'Milk':_ic('milk','#5C6BC0'),
  'Tea Leaves':_ic('coffee','#6D4C41'),
  'Charcoal':'<i data-lucide="flame" style="width:18px;height:18px;color:#E65100;vertical-align:middle"></i>',
  'Toilet Paper':_ic('scroll','#78909C'),'Matches/Candles':_ic('flame-kindling','#F57C00'),
  'Bathing Soap':_ic('bath','#EC407A'),'Toothpaste':_ic('smile','#00ACC1'),
  'Airtime / Data':'<i data-lucide="smartphone" style="width:18px;height:18px;color:#1565C0;vertical-align:middle"></i>',
  'Transport':'<i data-lucide="bus" style="width:18px;height:18px;color:#E65100;vertical-align:middle"></i>',
  'Fuel':'<i data-lucide="fuel" style="width:18px;height:18px;color:#E65100;vertical-align:middle"></i>',
  'Electricity':'<i data-lucide="zap" style="width:18px;height:18px;color:#F9A825;vertical-align:middle"></i>',
  'Rent':'<i data-lucide="home" style="width:18px;height:18px;color:#2F5D8A;vertical-align:middle"></i>',
  'Diapers':'<i data-lucide="baby" style="width:18px;height:18px;color:#EC407A;vertical-align:middle"></i>',
  'Money Sent':'<i data-lucide="send" style="width:18px;height:18px;color:#1B5E20;vertical-align:middle"></i>',
  'School Fees':'<i data-lucide="graduation-cap" style="width:18px;height:18px;color:#1565C0;vertical-align:middle"></i>',
  'Other':'<i data-lucide="package" style="width:18px;height:18px;color:#6D4C41;vertical-align:middle"></i>',
  'Salary/Income':'<i data-lucide="wallet" style="width:18px;height:18px;color:#1B5E20;vertical-align:middle"></i>',
  'Business Income':'<i data-lucide="briefcase" style="width:18px;height:18px;color:#1565C0;vertical-align:middle"></i>',
  'Farm Income':'<i data-lucide="sprout" style="width:18px;height:18px;color:#2E7D32;vertical-align:middle"></i>',
  'Other Income':'<i data-lucide="coins" style="width:18px;height:18px;color:#F9A825;vertical-align:middle"></i>'
};

const ITEM_CATS = {
  Food:['Tomatoes','Onions','Maize Flour (Ufa)','Cooking Oil','Sugar','Salt','Rice',
        'Beans (Nyemba)','Potatoes','Cabbage','Chicken','Fish (Nsomba)','Bread','Milk','Tea Leaves'],
  Household:['Soap (bar)','Washing Powder','Charcoal','Toilet Paper','Matches/Candles','Electricity','Rent'],
  Personal:['Bathing Soap','Toothpaste','Diapers'],
  Transport:['Transport','Fuel','Money Sent'],
  Other:['Airtime / Data','School Fees','Electricity','Other']
};

const CAT_COLORS = {Food:'#2E7D32',Household:'#1565C0',Personal:'#E91E63',Transport:'#E65100',Other:'#6D4C41'};
const PIE_COLORS = ['#176B78','#E91E63','#1565C0','#2E7D32','#E65100','#6A4C93','#F57F17','#2F5D8A','#558B2F','#795548'];
const QUICK_PICKS = ['Tomatoes','Maize Flour (Ufa)','Cooking Oil','Sugar','Soap (bar)','Rice','Charcoal','Bread','Transport','Airtime / Data'];
const NO_QTY_ITEMS=['Money Sent','Airtime / Data','Rent','School Fees','Transport','Electricity','Other'];
const MEMBER_COLORS = ['#176B78','#E91E63','#1565C0','#2E7D32','#E65100','#6A4C93','#AD1457','#2F5D8A','#558B2F','#795548'];
// Shown in Settings > About, the What's New popup, and the CSV/PDF export footers.
// Keep this equal to the number in V at the top of sw.js ("bajeti-v" + this).
const APP_VERSION = '9.21.10';
// Startup: false = a signed-in person goes straight to Home (or to the PIN screen if a PIN is set).
// true = the old "Welcome back, <name>" screen with a Continue button comes first.
const WELCOME_SCREEN = false;
// The AI proxy (Cloudflare Worker). One place to change it.
const AI_URL = 'https://bajeti-pay.kabangorodrick6.workers.dev/chat';   // Bajeti AI runs inside the payments Worker (Premium only, counted on the server)
// Premium plans: months -> price in MWK. Keep equal to PRICES in functions/lib.js (tests/prices.test.js checks it).
const PLANS = { 1: { months:1, price:1500, label:'1 Month' }, 3: { months:3, price:4000, label:'3 Months' } };
// Household limits — change these values to adjust limits app-wide
const HOUSEHOLD_LIMITS = { free: 3, premium: Infinity };
// Deep link base URL — used in QR codes and join links
const APP_BASE_URL = 'https://rodart265.github.io/bajeti-yanga/';
// Reusable app logo SVG — bar chart with cyan accent
const APP_LOGO_SVG = (size, bg) => `<svg width="${size}" height="${size}" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="52" height="52" rx="13" fill="${bg||'rgba(255,255,255,0.18)'}"/><rect x="8" y="34" width="9" height="10" rx="2.5" fill="rgba(255,255,255,0.4)"/><rect x="21" y="24" width="9" height="20" rx="2.5" fill="rgba(255,255,255,0.65)"/><rect x="34" y="14" width="9" height="30" rx="2.5" fill="#fff"/><polygon points="34,18 38.5,9 43,18" fill="#00E5FF"/></svg>`;

// ===============================================
// 2. STATE -- only after all consts
// ===============================================

let lang = localStorage.getItem('nb_lang') || 'en';
let curUser = null, hhId = null, unsub = null, authReg = false;
// Guest mode (js/12a-guest.js): true only while a first-time visitor is looking at the demo. The demo runs the real screens
// on sample data kept in memory. While it is true, _pxCol() hands out an in-memory stand-in, so nothing reaches Firebase.
let isGuestMode = false, _guestUid = null;
// ── Chipereganyu (rotating savings circle) state ──
let _idsBackfilledFor = null;   // household code whose records were given ids this session
let chipGroups = [], unsubChip = null, chipActiveId = null, chipTab = 'cycle';
let lCfg = JSON.parse(JSON.stringify(DEF_CFG));
let lPx = [];
// Set once the first batch of entries (_pxFirst) and of Chipereganyu groups (_chipFirst) has arrived. Until then Home, History
// and Summary show a loading skeleton instead of "MK 0", and the Chip screen and Home card one instead of "No group yet".
let _pxFirst = false, _chipFirst = false;
// Entries are loaded for the last PX_WINDOW_MONTHS months only; older months are fetched when someone looks at them.
const PX_WINDOW_MONTHS = 7;
let _pxMain = [], _pxOlder = [], _pxTrash = [], pxSince = '', pxOlderSince = '', unsubOlder = null, unsubTrash = null;
let lHHDoc = {};
let selItemKey = null;   // id of the picked budget item, so selItem (a list position) can be re-found if the list changes
let tab = 'home', selItem = null, fUser = 'all', logSrch = '';
let sortMode = 'cat', srchQ = '', logType = 'expense', histFilter = 'all', histTime = 'month';
// Tracks which Settings drill-down (members/items/goals/bills) is currently open, if any.
// Row-level actions (edit/delete/add) call back into this so they refresh the
// same drill-down instead of bouncing to the Settings hub.
let _stgSection = null;
let _sdPanelOpen = false; // Salary Day panel in Settings: collapsed by default, expands on tap
function _stgRefresh(){ if(_stgSection){ stgOpenSection(_stgSection, true); } else { rStg(); } }
// Live listener for the owner's pending-join-requests panel, so a request that's
// cancelled or declined disappears immediately instead of needing a manual refresh.
let _joinReqUnsub = null;
function _stopJoinReqListener(){ if(_joinReqUnsub){ _joinReqUnsub(); _joinReqUnsub = null; } }
let viewMonth = null;
let pinEntry = '', pinMode = 'check', pinTmp = '';
// Set right before showing the PIN screen from a specific origin screen, and
// consumed (reset) the moment it's used, so the back button can return a
// returning user to "Welcome back" instead of forcing them through sign-in
// again. Left null for all other PIN entry points (setup, resume-lock,
// in-app PIN change) which keep their existing, already-correct fallback.
let _pinBackTarget = null;
let unsubHH = null; // Household document listener - separate from purchases listener
let unsubJoinBadge = null; let _joinBadgeFor = null; // Pending-join-request badge listener (owner only)
let _lastMemberUids = null; // Snapshot of memberUids from the previous household-doc update, used to detect new joins

// ── Performance: memoized totals ──
// Invalidated whenever lPx or viewMonth changes
let _memoKey = '', _memoSp = 0, _memoIn = 0, _memoByItem = {};
function _invalidateMemo(){ _memoKey = ''; }
function _ensureMemo(){
  const key = (hhId||'')+'|'+(viewMonth?viewMonth.m+'-'+viewMonth.y:'')+'|'+((lCfg&&lCfg.salaryDay)||0)+'|'+lPx.length;
  if(key === _memoKey) return;
  _memoKey = key;
  _memoSp = 0; _memoIn = 0; _memoByItem = {};
  lPx.forEach(p=>{
    if(p.deleted) return;
    if(!isTM(p.date)) return;
    const a = Number(p.amount)||0;
    if(p.type==='income'){ _memoIn+=a; }
    else { _memoSp+=a; _memoByItem[p.item]=(_memoByItem[p.item]||0)+a; }
  });
}
