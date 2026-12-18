const CFG={name:"Cheeper",ebay:"YOUR_EPN_CAMPAIGN_ID",amazon:"YOUR_AMAZON_TAG-21",email:"YOUR_EMAIL_HERE"};
/* Optional real prices and links, by variant name: OFFERS["iPhone 15 Pro"]={price:449,ebay:"your eBay link",amazon:"your Amazon link"}; */
const OFFERS={};
/* Add a series: copy a card, change img (the file name in assets/products, without .png), year, name, desc, specs and vars. Cards show in this order, left to right. */
const LINEUP={
iphone:{label:"iPhone",cards:[
{img:"iphone-12",year:"2020",name:"iPhone 12 series",desc:"5G and MagSafe arrive, at the lowest prices.",specs:["A14 Bionic chip","5G and MagSafe","Lightning port"],vars:["iPhone 12 mini","iPhone 12","iPhone 12 Pro","iPhone 12 Pro Max"]},
{img:"iphone-13",year:"2021",name:"iPhone 13 series",desc:"A faster chip and better battery life than the 12.",specs:["A15 Bionic chip","Smaller notch","Lightning port"],vars:["iPhone 13 mini","iPhone 13","iPhone 13 Pro","iPhone 13 Pro Max"]},
{img:"iphone-14",year:"2022",name:"iPhone 14 series",desc:"Satellite emergency SOS, and the Dynamic Island on Pro.",specs:["A15 chip (A16 on Pro)","Emergency SOS via satellite","Lightning port"],vars:["iPhone 14","iPhone 14 Plus","iPhone 14 Pro","iPhone 14 Pro Max"]},
{img:"iphone-15",year:"2023",name:"iPhone 15 series",desc:"USB-C and the Dynamic Island on every model.",specs:["USB-C","48MP main camera","Dynamic Island"],vars:["iPhone 15","iPhone 15 Plus","iPhone 15 Pro","iPhone 15 Pro Max"]},
{img:"iphone-16",year:"2024–25",name:"iPhone 16 series",desc:"Adds the Action button across the range.",specs:["A18-series chips","Action button","USB-C"],vars:["iPhone 16e","iPhone 16","iPhone 16 Plus","iPhone 16 Pro","iPhone 16 Pro Max"]},
{img:"iphone-17",year:"2025–26",name:"iPhone 17 series",desc:"The current range, with a 120Hz screen on the main models.",specs:["A19-series chips","120Hz screen on 17, Air and Pro","USB-C"],vars:["iPhone 17e","iPhone Air","iPhone 17","iPhone 17 Pro","iPhone 17 Pro Max"]}
]},
mac:{label:"Mac",cards:[
{img:"mac-m1",year:"2020–21",name:"M1 MacBooks",desc:"The first Apple-chip Macs, still quick for everyday work.",specs:["Apple M1 family chip","Touch ID on every model","Thunderbolt / USB 4 ports"],vars:["MacBook Air 13-inch M1","MacBook Pro 13-inch M1","MacBook Pro 14-inch M1 Pro","MacBook Pro 16-inch M1 Pro"]},
{img:"mac-m2",year:"2022–23",name:"M2 MacBooks",desc:"A redesigned Air with MagSafe, plus a bigger 15-inch size.",specs:["Apple M2 family chip","MagSafe on every model except the 13-inch Pro","1080p camera on the Air"],vars:["MacBook Air 13-inch M2","MacBook Air 15-inch M2","MacBook Pro 13-inch M2","MacBook Pro 14-inch M2 Pro","MacBook Pro 16-inch M2 Pro"]},
{img:"mac-m3",year:"2023–24",name:"M3 MacBooks",desc:"A faster chip, and the Air can run two external displays.",specs:["Apple M3 family chip","Wi-Fi 6E","Two external displays on the Air with the lid closed"],vars:["MacBook Air 13-inch M3","MacBook Air 15-inch M3","MacBook Pro 14-inch M3","MacBook Pro 16-inch M3 Pro"]},
{img:"mac-m4",year:"2024–25",name:"M4 MacBooks",desc:"More memory as standard and a better camera.",specs:["Apple M4 family chip","Starts at 16GB memory","12MP Center Stage camera"],vars:["MacBook Air 13-inch M4","MacBook Air 15-inch M4","MacBook Pro 14-inch M4","MacBook Pro 16-inch M4 Pro"]},
{img:"mac-m5",year:"2025–26",name:"M5 MacBooks",desc:"The newest chips, released from October 2025.",specs:["Apple M5 family chip","Wi-Fi 7 on the March 2026 models","512GB starting storage on the Air"],vars:["MacBook Air 13-inch M5","MacBook Air 15-inch M5","MacBook Pro 14-inch M5","MacBook Pro 14-inch M5 Pro","MacBook Pro 16-inch M5 Pro"]}
]},
ipad:{label:"iPad",cards:[
{img:"ipad-2020",year:"2020",name:"2020 iPads",desc:"USB-C arrives on the Air, and the Pro gets a LiDAR scanner.",specs:["Chips from A12 to A14","Apple Pencil 2 on Air and Pro","LiDAR scanner on the Pro"],vars:["iPad 8th generation","iPad Air 4th generation","iPad Pro 11-inch 2020","iPad Pro 12.9-inch 2020"]},
{img:"ipad-2021",year:"2021",name:"2021 iPads",desc:"The mini is redesigned and the Pro gets the M1 chip.",specs:["A13, A15 and M1 chips","USB-C on the mini and Pro","Lightning on the standard iPad"],vars:["iPad 9th generation","iPad mini 6th generation","iPad Pro 11-inch M1","iPad Pro 12.9-inch M1"]},
{img:"ipad-2022",year:"2022",name:"2022 iPads",desc:"USB-C and a bigger screen on the standard iPad.",specs:["USB-C on every model","M1 chip in the Air","M2 chip in the Pro"],vars:["iPad 10th generation","iPad Air 5th generation","iPad Pro 11-inch M2","iPad Pro 12.9-inch M2"]},
{img:"ipad-2024",year:"2024",name:"2024 iPads",desc:"OLED arrives on the Pro, and the Air gets a 13-inch size.",specs:["A17 Pro chip in the mini","M2 chip in the Air","M4 chip and OLED in the Pro"],vars:["iPad mini 7th generation","iPad Air 11-inch M2","iPad Air 13-inch M2","iPad Pro 11-inch M4","iPad Pro 13-inch M4"]},
{img:"ipad-2025",year:"2025",name:"2025 iPads",desc:"A new standard iPad, an M3 Air and an M5 Pro.",specs:["A16 chip in the standard iPad","M3 chip in the Air","M5 chip in the Pro"],vars:["iPad 11th generation","iPad Air 11-inch M3","iPad Air 13-inch M3","iPad Pro 11-inch M5","iPad Pro 13-inch M5"]},
{img:"ipad-2026",year:"2026",name:"2026 iPads",desc:"The newest iPad Air.",specs:["M4 chip","11 and 13-inch sizes","Newest iPad Air"],vars:["iPad Air 11-inch M4","iPad Air 13-inch M4"]}
]},
watch:{label:"Watch",cards:[
{img:"watch-2020",year:"2020",name:"2020 watches",desc:"A blood oxygen sensor arrives on the Series 6.",specs:["Always-on display on Series 6","Blood oxygen on Series 6","The SE has no always-on display"],vars:["Apple Watch Series 6","Apple Watch SE 1st generation"]},
{img:"watch-2021",year:"2021",name:"2021 watches",desc:"A bigger, tougher screen.",specs:["Larger screen than Series 6","Crack-resistant front crystal","Faster charging"],vars:["Apple Watch Series 7"]},
{img:"watch-2022",year:"2022",name:"2022 watches",desc:"Temperature sensing, crash detection and the first Ultra.",specs:["Crash detection on all three","Temperature sensing on Series 8 and Ultra","Ultra has a 49mm titanium case"],vars:["Apple Watch Series 8","Apple Watch SE 2nd generation","Apple Watch Ultra"]},
{img:"watch-2023",year:"2023",name:"2023 watches",desc:"The S9 chip and the double tap gesture.",specs:["S9 chip","Double tap gesture","Brighter display than before"],vars:["Apple Watch Series 9","Apple Watch Ultra 2"]},
{img:"watch-2024",year:"2024",name:"2024 watches",desc:"Thinner, with a wider display.",specs:["Wide-angle OLED display","Thinner case than Series 9","Water resistant to 50 metres"],vars:["Apple Watch Series 10"]},
{img:"watch-2025",year:"2025",name:"2025 watches",desc:"5G on all three, and longer battery life on Series 11 and Ultra 3.",specs:["5G cellular models on all three","S10 chip in all three","Ultra 3 adds satellite connectivity"],vars:["Apple Watch Series 11","Apple Watch SE 3","Apple Watch Ultra 3"]}
]}
};
