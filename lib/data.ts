export type Lead = { id:number; company:string; contact:string; product:'HustleBot'|'Fleexa'; stage:string; owner:string; value:number; next:string; phone:string; notes:string };
export const initialLeads: Lead[] = [
 {id:1,company:'Martial Volvo',contact:'Gaurav C Sogi',product:'HustleBot',stage:'Proposal Sent',owner:'Bharath',value:18000,next:'Confirm proposal',phone:'9886756111',notes:'Demo completed; proposal sent.'},
 {id:2,company:'Harsha Toyota',contact:'Hari Prasad',product:'HustleBot',stage:'Meeting',owner:'Bharath',value:30000,next:'Schedule CEO meeting',phone:'9000900521',notes:'Initial pitch completed; meeting pending.'},
 {id:3,company:'Jubilant Motor Works',contact:'Shrinit',product:'HustleBot',stage:'Proposal Sent',owner:'Bharath',value:24000,next:'Follow up on proposal',phone:'8262916513',notes:'Proposal sent.'},
 {id:4,company:'PPS Skoda / MG',contact:'Mark',product:'HustleBot',stage:'Qualified',owner:'Bharath',value:24000,next:'Get meeting confirmation',phone:'9281034741',notes:'Awaiting meeting confirmation.'},
 {id:5,company:'Dhruvdesh Hyundai',contact:'iMAPANA',product:'HustleBot',stage:'Proposal Sent',owner:'Bharath',value:30000,next:'Commercial follow-up',phone:'9900089142',notes:'Proposal sent.'},
 {id:6,company:'VST Group',contact:'Lohit',product:'Fleexa',stage:'New',owner:'Bharath',value:85000,next:'Qualify fleet requirement',phone:'8884009199',notes:'Scouting in progress.'},
 {id:7,company:'Advaith JCB',contact:'Sales Team',product:'Fleexa',stage:'Demo',owner:'Bharath',value:120000,next:'Share technical proposal',phone:'',notes:'Existing prospect.'},
 {id:8,company:'Pavan Hyundai',contact:'Marketing Team',product:'HustleBot',stage:'Customer',owner:'Bharath',value:30000,next:'Review wallet and renewal',phone:'',notes:'Existing customer.'}
];
export const invoices = [
 {no:'SOL2025-26-490 / 502',client:'Pavan Hyundai',legal:'Vayuputra Automobiles Pvt Ltd',subscription:30000,messaging:1970,received:true,generated:true},
 {no:'SOL-2025-26-007',client:'Blue Hyundai',legal:'Saphire Motors',subscription:60000,messaging:31322,received:true,generated:true},
 {no:'SOL-2026-27-007',client:'JSV JLR Land Rover',legal:'JSV Motors and Constructions Pvt Ltd',subscription:24000,messaging:0,received:true,generated:true},
 {no:'SOL2026-27001',client:'Martial Volvo',legal:'Martial Motors Pvt Ltd',subscription:18000,messaging:5000,received:true,generated:true},
 {no:'SOL-2026-27-027',client:'Advaith JCB',legal:'Advaith Motors Pvt Ltd',subscription:20000,messaging:0,received:true,generated:true},
 {no:'SOL-2026-27-052',client:'Blue Hyundai',legal:'Saphire Motors',subscription:0,messaging:30000,received:true,generated:true},
 {no:'SOL-2026-27-058',client:'Blue Hyundai',legal:'Saphire Motors',subscription:0,messaging:60000,received:false,generated:true}
];
export const contacts = [
 {name:'Tushar Chhabhaya',company:'Arya EV',role:'Director',segment:'Automobile',phone:'9537969155'},
 {name:'Abbas Namazi',company:'BMW KUN',role:'Marketing Head',segment:'Automobile',phone:'9840034374'},
 {name:'Dev Senapati',company:'Harsha Group',role:'Group CEO',segment:'Automobile',phone:'7077000373'},
 {name:'Krishna Prasad Nair',company:'GRT Jewellers',role:'Senior Marketing Manager',segment:'Jewellery',phone:'9941807391'},
 {name:'G Nishanth',company:'Khivraj Elixir Pvt. Ltd.',role:'Digital Marketing Manager',segment:'Automobile',phone:'8553868600'},
 {name:'Niranjan Reddy',company:'Apollo Dialysis Clinics',role:'Marketing & Brand Manager',segment:'Healthcare',phone:'9885881525'}
];
