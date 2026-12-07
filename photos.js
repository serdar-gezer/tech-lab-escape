/* Real photos (img/p/<key>.jpg) from Wikimedia Commons and Openverse, with credits. */
(function (root) {
const Photos = {
"keys": [
"tablet",
"desktop",
"server",
"microwave",
"keyboard",
"mouse",
"microphone",
"webcam",
"scanner",
"touchpad",
"speakers",
"printer",
"headphones",
"projector",
"cpu",
"vacuum",
"rj45",
"headset",
"smartphone",
"laptop",
"monitor",
"usbc",
"usba",
"dpplug",
"micro",
"icchip",
"transistor",
"standoff",
"pcie",
"sataport",
"psu",
"backio",
"atx24",
"dimm",
"sock",
"motherboard",
"m2"
],
"credits": [
[
"tablet",
"ImPad 0410, Tablet-Computer aus der Ukraine",
"Jürg Vollmer",
"CC BY-SA 2.0",
"https://www.flickr.com/photos/38991455@N08/5634006679"
],
[
"desktop",
"Desktop - 16th April 2008",
"William Hook",
"CC BY-SA 2.0",
"https://www.flickr.com/photos/83542829@N00/2418322769"
],
[
"server",
"My server rack.",
"mikeshelby",
"CC BY 2.0",
"https://www.flickr.com/photos/64891221@N00/5224923745"
],
[
"microwave",
"microwave oven",
"Mr Thinktank",
"CC BY 2.0",
"https://www.flickr.com/photos/34621580@N00/4047915319"
],
[
"keyboard",
"Computer Keyboard - stock photo",
"espensorvik",
"CC BY 2.0",
"https://www.flickr.com/photos/28478778@N05/5728453795"
],
[
"mouse",
"Computer Mouse Isolated on White Background",
"Trostle",
"CC BY 2.0",
"https://www.flickr.com/photos/42183150@N00/6848810640"
],
[
"microphone",
"Blue Yeti Blackout USB microphone",
"gapmail",
"CC0",
"https://www.flickr.com/photos/191694820@N03/51844234538"
],
[
"webcam",
"Webcam",
"MShades",
"CC BY 2.0",
"https://www.flickr.com/photos/23054755@N00/2404442122"
],
[
"scanner",
"Flatbed Scanner",
"thangarajah2",
"CC BY 2.0",
"https://www.flickr.com/photos/126298961@N05/14715923972"
],
[
"touchpad",
"Child interacting with a laptop touchpad while sitting at a table",
"nenad53",
"CC BY 2.0",
"https://www.flickr.com/photos/202780880@N02/54558445249"
],
[
"speakers",
"horrified computer speaker",
"arripay",
"CC BY-SA 2.0",
"https://www.flickr.com/photos/27466406@N00/5641339046"
],
[
"printer",
"Canon PIXMA iP3000 InkJet Printer",
"adamdachis",
"CC BY 2.0",
"https://www.flickr.com/photos/7953937@N04/7696009270"
],
[
"headphones",
"Headphone",
"nSeika",
"CC BY 2.0",
"https://www.flickr.com/photos/33542052@N07/8921102852"
],
[
"projector",
"Sanyo PLC XP200L Data and video projector for Hire",
"AV Hire London",
"CC BY 2.0",
"https://www.flickr.com/photos/56507339@N02/5570770310"
],
[
"cpu",
"Cpu Processor",
"Lenharth Systems",
"CC0",
"https://stocksnap.io/photo/cpu-processor-SPQ6DQLFLF"
],
[
"vacuum",
"Philips Miniwatt Vacuum Tubes",
"dvanzuijlekom",
"CC BY-SA 2.0",
"https://www.flickr.com/photos/52365139@N05/11252049965"
],
[
"rj45",
"you plug it into the ether",
"theilr",
"CC BY-SA 2.0",
"https://www.flickr.com/photos/90863480@N00/2663198969"
],
[
"headset",
"Headset with Microphone - Sennheiser, circa 1990",
"unknown",
"CC BY 4.0",
"https://collections.museumsvictoria.com.au/items/819232"
],
[
"smartphone",
"Highscreen Boost - Android smartphone.jpg",
"Sergey solom",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Highscreen_Boost_-_Android_smartphone.jpg"
],
[
"laptop",
"Lenovo ThinkPad T490.jpg",
"P2u111",
"CC BY 4.0",
"https://commons.wikimedia.org/wiki/File:Lenovo_ThinkPad_T490.jpg"
],
[
"monitor",
"Computer monitor.jpg",
"Zzubnik",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Computer_monitor.jpg"
],
[
"usbc",
"USB Type-C plug 20170626 crop.jpg",
"Santeri Viinamäki",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:USB_Type-C_plug_20170626_crop.jpg"
],
[
"usba",
"USB Male Plug Type A.jpg",
"André Karwath aka Aka",
"CC BY-SA 2.5",
"https://commons.wikimedia.org/wiki/File:USB_Male_Plug_Type_A.jpg"
],
[
"dpplug",
"DisplayPort connector-male-front oblique PNr°0440.jpg",
"D-Kuru",
"CC BY-SA 3.0 at",
"https://commons.wikimedia.org/wiki/File:DisplayPort_connector-male-front_oblique_PNr%C2%B00440.jpg"
],
[
"micro",
"Intel C8080A Prozessor.jpeg",
"Frank Zheng",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Intel_C8080A_Prozessor.jpeg"
],
[
"icchip",
"NE555 DIP & SOIC.jpg",
"Swift.Hg",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:NE555_DIP_%26_SOIC.jpg"
],
[
"transistor",
"Transistor - 1.jpg",
"Pxchanh",
"CC0",
"https://commons.wikimedia.org/wiki/File:Transistor_-_1.jpg"
],
[
"standoff",
"Three types of standoffs.jpg",
"Petteri Aimonen",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Three_types_of_standoffs.jpg"
],
[
"pcie",
"HyperTransport16 pcie8riser pcie16.jpg",
"Tobias Maier",
"CC0",
"https://commons.wikimedia.org/wiki/File:HyperTransport16_pcie8riser_pcie16.jpg"
],
[
"sataport",
"Smr-mme--pcb-sata.jpg",
"Toniperis",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Smr-mme--pcb-sata.jpg"
],
[
"psu",
"Power Supply ATX-450PNF.jpg",
"Victor Korniyenko",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Power_Supply_ATX-450PNF.jpg"
],
[
"backio",
"ZotacION2.jpg",
"Fabexplosive",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:ZotacION2.jpg"
],
[
"atx24",
"24-pin ATX power plug from a Seasonic PSU 20131105.jpg",
"Dsimic",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:24-pin_ATX_power_plug_from_a_Seasonic_PSU_20131105.jpg"
],
[
"dimm",
"Dual channel slots.jpg",
"User:Matrix87",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Dual_channel_slots.jpg"
],
[
"sock",
"Socket 1151 closed 01.jpg",
"Xaar",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Socket_1151_closed_01.jpg"
],
[
"motherboard",
"ASUS P5N7A-VM.JPG",
"Soeb",
"CC0",
"https://commons.wikimedia.org/wiki/File:ASUS_P5N7A-VM.JPG"
],
[
"m2",
"M.2 steckplatz auf einer hauptplatine IMGP5340 smial wp.jpg",
"smial",
"Free Art License",
"https://commons.wikimedia.org/wiki/File:M.2_steckplatz_auf_einer_hauptplatine_IMGP5340_smial_wp.jpg"
],
[
"board_spot",
"Asus-ROG-Strix-Z390-F-Gaming-Motherboard 20201120 DSC6025.jpg",
"PantheraLeo1359531",
"CC BY 4.0",
"https://commons.wikimedia.org/wiki/File:Asus-ROG-Strix-Z390-F-Gaming-Motherboard_20201120_DSC6025.jpg"
],
[
"back_spot",
"ATX Computer cases, back view.jpg",
"Dmitry Makeev",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:ATX_Computer_cases,_back_view.jpg"
]
]
};
if (typeof module !== "undefined") module.exports = Photos; else root.Photos = Photos;
})(this);
