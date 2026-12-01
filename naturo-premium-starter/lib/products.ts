export type Product={id:number;slug:string;name:string;category:string;price:number;oldPrice?:number;tag?:string;image:string;description:string};
export const products:Product[]=[
{id:1,slug:'organic-honey',name:'খাঁটি প্রাকৃতিক মধু',category:'Natural Food',price:650,oldPrice:750,tag:'জনপ্রিয়',image:'https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=900&q=85',description:'প্রাকৃতিক উৎস থেকে সংগ্রহ করা সুস্বাদু মধু। দৈনন্দিন খাবারে প্রাকৃতিক মিষ্টির একটি চমৎকার বিকল্প।'},
{id:2,slug:'premium-dates',name:'প্রিমিয়াম খেজুর',category:'Dry Fruits',price:480,oldPrice:550,tag:'বেস্ট সেলার',image:'https://images.unsplash.com/photo-1604495772376-9657f0035eb5?w=900&q=85',description:'বাছাই করা মানসম্মত খেজুর।'},
{id:3,slug:'cold-pressed-oil',name:'কোল্ড প্রেসড সরিষার তেল',category:'Cooking Essentials',price:390,tag:'প্রাকৃতিক',image:'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=900&q=85',description:'ঐতিহ্যবাহী পদ্ধতিতে প্রস্তুত সুগন্ধি সরিষার তেল।'},
{id:4,slug:'herbal-tea',name:'হারবাল চা',category:'Wellness',price:320,oldPrice:380,image:'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=900&q=85',description:'সতেজ অনুভূতির জন্য সুগন্ধি হারবাল চা।'},
{id:5,slug:'organic-ghee',name:'দেশি ঘি',category:'Natural Food',price:850,tag:'নতুন',image:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&q=85',description:'রান্না ও পরিবেশনে ব্যবহারযোগ্য সুগন্ধি ঘি।'},
{id:6,slug:'black-seed',name:'কালোজিরা',category:'Spices',price:180,image:'https://images.unsplash.com/photo-1599909533730-f9d4c6a2f9d1?w=900&q=85',description:'বাছাই করা পরিষ্কার কালোজিরা।'}
];
