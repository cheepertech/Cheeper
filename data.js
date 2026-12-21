const CFG={name:"Cheeper",logoA:"CHEEP",logoB:"ER",ebay:"YOUR_EPN_CAMPAIGN_ID",amazon:"YOUR_AMAZON_TAG-21",email:"YOUR_EMAIL_HERE"};
/* To change the name later: edit name, logoA (white part) and logoB (green part) above. */
/* The stores we search. To add one, add a line: id, the name shown on its button, and a link recipe. For a network such as Awin or Impact, the link is the network's tracking address followed by the store's search address. */
const STORES=[
{id:"ebay",name:"eBay",link:v=>`https://www.ebay.co.uk/sch/i.html?_nkw=${encodeURIComponent("refurbished "+v)}&mkcid=1&mkrid=710-53481-19255-0&siteid=3&campid=${CFG.ebay}&toolid=10001&mkevt=1`},
{id:"amazon",name:"Amazon",link:v=>`https://www.amazon.co.uk/s?k=${encodeURIComponent("renewed "+v)}&tag=${CFG.amazon}`}
];
/* Optional real prices and links, by model name, one entry per store id: OFFERS["iPhone 15 Pro"]={ebay:{price:449,url:"your eBay link"},amazon:{price:479,url:"your Amazon link"}}; */
const OFFERS={};
/* Hand-written advice for popular comparisons. The key is the model names in A to Z order, joined with | */
const VERDICTS={
"iPhone 15 Pro|iPhone 17":"The 15 Pro keeps the smooth 120Hz screen and adds a zoom camera, and usually costs less. You give up the newer chip and longer battery life.",
"iPhone 15 Pro|iPhone 16|iPhone 17":"Usually the 15 Pro. It keeps the smooth screen and adds zoom, for less than the 17."
};
/* Model details for the compare tool: [screen size in inches, refresh rate, chip, chip order, camera, camera order, battery hours of video, body, storage from in GB] */
const MODELS={
"iPhone 12 mini":[5.4,60,"A14",14,"Main and wide-angle",2,15,"Aluminium",64],
"iPhone 12":[6.1,60,"A14",14,"Main and wide-angle",2,17,"Aluminium",64],
"iPhone 12 Pro":[6.1,60,"A14",14,"Main, wide-angle and 2x zoom",4,17,"Stainless steel",128],
"iPhone 12 Pro Max":[6.7,60,"A14",14,"Main, wide-angle and 2.5x zoom",4,20,"Stainless steel",128],
"iPhone 13 mini":[5.4,60,"A15",15,"Main and wide-angle",2,17,"Aluminium",128],
"iPhone 13":[6.1,60,"A15",15,"Main and wide-angle",2,19,"Aluminium",128],
"iPhone 13 Pro":[6.1,120,"A15",15,"Main, wide-angle and 3x zoom",4,22,"Stainless steel",128],
"iPhone 13 Pro Max":[6.7,120,"A15",15,"Main, wide-angle and 3x zoom",4,28,"Stainless steel",128],
"iPhone 14":[6.1,60,"A15",15,"Main and wide-angle",2,20,"Aluminium",128],
"iPhone 14 Plus":[6.7,60,"A15",15,"Main and wide-angle",2,26,"Aluminium",128],
"iPhone 14 Pro":[6.1,120,"A16",16,"48MP main, wide-angle and 3x zoom",5,23,"Stainless steel",128],
"iPhone 14 Pro Max":[6.7,120,"A16",16,"48MP main, wide-angle and 3x zoom",5,29,"Stainless steel",128],
"iPhone 15":[6.1,60,"A16",16,"48MP main and wide-angle",3,20,"Aluminium",128],
"iPhone 15 Plus":[6.7,60,"A16",16,"48MP main and wide-angle",3,26,"Aluminium",128],
"iPhone 15 Pro":[6.1,120,"A17 Pro",17,"48MP main, wide-angle and 3x zoom",5,23,"Titanium",128],
"iPhone 15 Pro Max":[6.7,120,"A17 Pro",17,"48MP main, wide-angle and 5x zoom",6,29,"Titanium",256],
"iPhone 16e":[6.1,60,"A18",18,"Single 48MP camera",1,26,"Aluminium",128],
"iPhone 16":[6.1,60,"A18",18,"48MP main and wide-angle",3,22,"Aluminium",128],
"iPhone 16 Plus":[6.7,60,"A18",18,"48MP main and wide-angle",3,27,"Aluminium",128],
"iPhone 16 Pro":[6.3,120,"A18 Pro",18.5,"48MP main, wide-angle and 5x zoom",6,27,"Titanium",128],
"iPhone 16 Pro Max":[6.9,120,"A18 Pro",18.5,"48MP main, wide-angle and 5x zoom",6,33,"Titanium",256],
"iPhone Air":[6.5,120,"A19 Pro",19.5,"Single 48MP camera",1,27,"Titanium",256],
"iPhone 17":[6.3,120,"A19",19,"48MP main and 48MP wide-angle",4,30,"Aluminium",256],
"iPhone 17 Pro":[6.3,120,"A19 Pro",19.5,"48MP main, wide-angle and zoom",7,33,"Aluminium",256],
"iPhone 17 Pro Max":[6.9,120,"A19 Pro",19.5,"48MP main, wide-angle and zoom",7,39,"Aluminium",256]
};
/* Add a series: copy a card. img is the picture name (see image-names.txt), cards show left to right. Specs are "Label: text". */
const LINEUP={
iphone:{label:"iPhone",cards:[
{img:"iphone-12",year:"2020",name:"iPhone 12 series",desc:"5G and MagSafe arrive, at the lowest prices.",specs:["Screen: OLED, standard 60Hz","Chip: A14 Bionic","Camera: main and wide-angle, zoom on Pro","Body: aluminium, steel on Pro"],vars:["iPhone 12 mini","iPhone 12","iPhone 12 Pro","iPhone 12 Pro Max"]},
{img:"iphone-13",year:"2021",name:"iPhone 13 series",desc:"A faster chip and better battery life than the 12.",specs:["Screen: OLED, smooth 120Hz on Pro","Chip: A15 Bionic","Camera: main and wide-angle, zoom on Pro","Body: aluminium, steel on Pro"],vars:["iPhone 13 mini","iPhone 13","iPhone 13 Pro","iPhone 13 Pro Max"]},
{img:"iphone-14",year:"2022",name:"iPhone 14 series",desc:"Satellite emergency SOS, and the Dynamic Island on Pro.",specs:["Screen: OLED, smooth 120Hz on Pro","Chip: A15, or A16 on Pro","Camera: 48MP main on Pro","Body: aluminium, steel on Pro"],vars:["iPhone 14","iPhone 14 Plus","iPhone 14 Pro","iPhone 14 Pro Max"]},
{img:"iphone-15",year:"2023",name:"iPhone 15 series",desc:"USB-C and the Dynamic Island on every model.",specs:["Screen: OLED, smooth 120Hz on Pro","Chip: A16, or A17 Pro on Pro","Camera: 48MP main on every model","Body: titanium on Pro, aluminium on the rest"],vars:["iPhone 15","iPhone 15 Plus","iPhone 15 Pro","iPhone 15 Pro Max"]},
{img:"iphone-16",year:"2024–25",name:"iPhone 16 series",desc:"Adds the Action button across the range.",specs:["Screen: OLED, smooth 120Hz on Pro","Chip: A18, or A18 Pro on Pro","Camera: 48MP main on every model","Body: titanium on Pro, aluminium on the rest"],vars:["iPhone 16e","iPhone 16","iPhone 16 Plus","iPhone 16 Pro","iPhone 16 Pro Max"]},
{img:"iphone-17",year:"2025–26",name:"iPhone 17 series",desc:"The current range, with a smooth screen on the main models.",specs:["Screen: OLED, smooth 120Hz on 17, Air and Pro","Chip: A19, or A19 Pro on Air and Pro","Camera: 48MP main on every model","Body: aluminium, titanium on the Air"],vars:["iPhone 17e","iPhone Air","iPhone 17","iPhone 17 Pro","iPhone 17 Pro Max"]}
]},
mac:{label:"Mac",cards:[
{img:"mac-m1",year:"2020–21",name:"M1 MacBooks",desc:"The first Apple-chip Macs, still quick for everyday work.",specs:["Chip: Apple M1 family","Security: Touch ID on every model","Ports: Thunderbolt / USB 4"],vars:["MacBook Air 13-inch M1","MacBook Pro 13-inch M1","MacBook Pro 14-inch M1 Pro","MacBook Pro 16-inch M1 Pro"]},
{img:"mac-m2",year:"2022–23",name:"M2 MacBooks",desc:"A redesigned Air with MagSafe, plus a bigger 15-inch size.",specs:["Chip: Apple M2 family","Charging: MagSafe on every model except the 13-inch Pro","Camera: 1080p on the Air"],vars:["MacBook Air 13-inch M2","MacBook Air 15-inch M2","MacBook Pro 13-inch M2","MacBook Pro 14-inch M2 Pro","MacBook Pro 16-inch M2 Pro"]},
{img:"mac-m3",year:"2023–24",name:"M3 MacBooks",desc:"A faster chip, and the Air can run two external displays.",specs:["Chip: Apple M3 family","Wi-Fi: Wi-Fi 6E","Displays: the Air runs two external screens with the lid closed"],vars:["MacBook Air 13-inch M3","MacBook Air 15-inch M3","MacBook Pro 14-inch M3","MacBook Pro 16-inch M3 Pro"]},
{img:"mac-m4",year:"2024–25",name:"M4 MacBooks",desc:"More memory as standard and a better camera.",specs:["Chip: Apple M4 family","Memory: starts at 16GB","Camera: 12MP Center Stage"],vars:["MacBook Air 13-inch M4","MacBook Air 15-inch M4","MacBook Pro 14-inch M4","MacBook Pro 16-inch M4 Pro"]},
{img:"mac-m5",year:"2025–26",name:"M5 MacBooks",desc:"The newest chips, released from October 2025.",specs:["Chip: Apple M5 family","Wi-Fi: Wi-Fi 7 on the March 2026 models","Storage: 512GB to start on the Air"],vars:["MacBook Air 13-inch M5","MacBook Air 15-inch M5","MacBook Pro 14-inch M5","MacBook Pro 14-inch M5 Pro","MacBook Pro 16-inch M5 Pro"]}
]},
ipad:{label:"iPad",cards:[
{img:"ipad-2020",year:"2020",name:"2020 iPads",desc:"USB-C arrives on the Air, and the Pro gets a LiDAR scanner.",specs:["Chip: A12 to A14","Pencil: Apple Pencil 2 on Air and Pro","Extra: LiDAR scanner on the Pro"],vars:["iPad 8th generation","iPad Air 4th generation","iPad Pro 11-inch 2020","iPad Pro 12.9-inch 2020"]},
{img:"ipad-2021",year:"2021",name:"2021 iPads",desc:"The mini is redesigned and the Pro gets the M1 chip.",specs:["Chip: A13, A15 and M1","Charging: USB-C on mini and Pro, Lightning on the standard iPad","Screen: bigger screen on the mini"],vars:["iPad 9th generation","iPad mini 6th generation","iPad Pro 11-inch M1","iPad Pro 12.9-inch M1"]},
{img:"ipad-2022",year:"2022",name:"2022 iPads",desc:"USB-C and a bigger screen on the standard iPad.",specs:["Charging: USB-C on every model","Chip: M1 in the Air, M2 in the Pro","Screen: 10.9-inch on the standard iPad"],vars:["iPad 10th generation","iPad Air 5th generation","iPad Pro 11-inch M2","iPad Pro 12.9-inch M2"]},
{img:"ipad-2024",year:"2024",name:"2024 iPads",desc:"OLED arrives on the Pro, and the Air gets a 13-inch size.",specs:["Chip: A17 Pro in the mini, M2 in the Air, M4 in the Pro","Screen: OLED on the Pro","Sizes: Air in 11 and 13-inch"],vars:["iPad mini 7th generation","iPad Air 11-inch M2","iPad Air 13-inch M2","iPad Pro 11-inch M4","iPad Pro 13-inch M4"]},
{img:"ipad-2025",year:"2025",name:"2025 iPads",desc:"A new standard iPad, an M3 Air and an M5 Pro.",specs:["Chip: A16 in the standard iPad, M3 in the Air, M5 in the Pro","Screen: OLED on the Pro","Sizes: Air in 11 and 13-inch"],vars:["iPad 11th generation","iPad Air 11-inch M3","iPad Air 13-inch M3","iPad Pro 11-inch M5","iPad Pro 13-inch M5"]},
{img:"ipad-2026",year:"2026",name:"2026 iPads",desc:"The newest iPad Air.",specs:["Chip: M4","Sizes: 11 and 13-inch","Range: the newest iPad Air"],vars:["iPad Air 11-inch M4","iPad Air 13-inch M4"]}
]},
watch:{label:"Watch",cards:[
{img:"watch-2020",year:"2020",name:"2020 watches",desc:"A blood oxygen sensor arrives on the Series 6.",specs:["Screen: always-on on Series 6, not on the SE","Health: blood oxygen on Series 6","Models: Series 6 and SE"],vars:["Apple Watch Series 6","Apple Watch SE 1st generation"]},
{img:"watch-2021",year:"2021",name:"2021 watches",desc:"A bigger, tougher screen.",specs:["Screen: larger than Series 6","Body: crack-resistant front crystal","Charging: faster than before"],vars:["Apple Watch Series 7"]},
{img:"watch-2022",year:"2022",name:"2022 watches",desc:"Temperature sensing, crash detection and the first Ultra.",specs:["Safety: crash detection on all three","Health: temperature sensing on Series 8 and Ultra","Body: Ultra has a 49mm titanium case"],vars:["Apple Watch Series 8","Apple Watch SE 2nd generation","Apple Watch Ultra"]},
{img:"watch-2023",year:"2023",name:"2023 watches",desc:"The S9 chip and the double tap gesture.",specs:["Chip: S9","Control: double tap gesture","Screen: brighter than before"],vars:["Apple Watch Series 9","Apple Watch Ultra 2"]},
{img:"watch-2024",year:"2024",name:"2024 watches",desc:"Thinner, with a wider display.",specs:["Screen: wide-angle OLED","Body: thinner case than Series 9","Water: resistant to 50 metres"],vars:["Apple Watch Series 10"]},
{img:"watch-2025",year:"2025",name:"2025 watches",desc:"5G on all three, and longer battery life on Series 11 and Ultra 3.",specs:["Network: 5G models on all three","Chip: S10 in all three","Extra: satellite connectivity on Ultra 3"],vars:["Apple Watch Series 11","Apple Watch SE 3","Apple Watch Ultra 3"]}
]}
};
