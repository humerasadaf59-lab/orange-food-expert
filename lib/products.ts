export type Product = {
 id:string; name:string; category:string; price:number|null; description:string;
 image:string; badge?:string; available:boolean;
};
export const categories = ["All","Deals","Fries","Nuggets","Kebabs","Samosa & Rolls","Paratha"];
export const products:Product[] = [
 {id:"deal-1250",name:"Family Deal",category:"Deals",price:1250,description:"A value-packed frozen food deal. Confirm the exact included items when ordering.",image:"https://images.unsplash.com/photo-1562967914-608f82629710?w=900&q=85",badge:"Popular deal",available:true},
 {id:"deal-1950",name:"Party Deal",category:"Deals",price:1950,description:"A larger assorted frozen food deal. Confirm the exact included items when ordering.",image:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=85",badge:"Great for sharing",available:true},
 {id:"fries",name:"1 KG Fries",category:"Fries",price:null,description:"Crispy frozen fries. Ask us for today's price.",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&q=85",available:true},
 {id:"nuggets",name:"Half KG Nuggets",category:"Nuggets",price:null,description:"Chicken nuggets, ready for your freezer.",image:"https://images.unsplash.com/photo-1562967914-608f82629710?w=900&q=85",available:true},
 {id:"kofta",name:"Chicken Kofta – 18 Pieces",category:"Kebabs",price:null,description:"Frozen chicken kofta. Contact us for price and availability.",image:"https://images.unsplash.com/photo-1529042410759-befb1204b468?w=900&q=85",available:true},
 {id:"chapli",name:"Chapli Kabab – 8 Pieces",category:"Kebabs",price:null,description:"Frozen chapli kababs. Contact us for price and availability.",image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=900&q=85",available:true},
 {id:"burger-patty",name:"Burger Patty – 8 Pieces",category:"Kebabs",price:null,description:"Frozen burger patties. Contact us for price and availability.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85",available:true},
 {id:"chicken-roll",name:"Chicken Roll – 12 Pieces",category:"Samosa & Rolls",price:null,description:"Frozen chicken rolls. Contact us for price and availability.",image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=900&q=85",available:true},
 {id:"samosa",name:"Chicken Samosa – 12 Pieces",category:"Samosa & Rolls",price:null,description:"Frozen chicken samosas. Contact us for price and availability.",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=85",available:true},
 {id:"seekh",name:"Seekh Kabab – 12 Pieces",category:"Kebabs",price:null,description:"Frozen seekh kababs. Contact us for price and availability.",image:"https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=85",available:true},
 {id:"gola",name:"Gola Kabab – 18 Pieces",category:"Kebabs",price:null,description:"Frozen gola kababs. Contact us for price and availability.",image:"https://images.unsplash.com/photo-1529042410759-befb1204b468?w=900&q=85",available:true},
 {id:"paratha",name:"Plain Paratha – 5 Pieces",category:"Paratha",price:null,description:"Frozen plain parathas. Contact us for price and availability.",image:"https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=900&q=85",available:true}
];
