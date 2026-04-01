export const PROVINCES = [
  "القاهرة (Cairo)", 
  "الجيزة (Giza)", 
  "الإسكندرية (Alexandria)", 
  "بورسعيد (Port Said)", 
  "أسوان (Aswan)",
  "كفر الشيخ (Kafr El Sheikh)"
];

export const DEPARTMENTS = ["مستشفى (Hospital)", "تأمين صحي (Insurance)"];

export const FACILITIES = [
  // Hospitals
  {
    id: "f1",
    name: "مستشفى القصر العيني (Kasr Al Ainy)",
    department: "مستشفى (Hospital)",
    province: "القاهرة (Cairo)",
    address: "شارع القصر العيني، وسط البلد، القاهرة",
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "f2",
    name: "مستشفى دار الفؤاد (Dar Al Fouad)",
    department: "مستشفى (Hospital)",
    province: "الجيزة (Giza)",
    address: "امتداد محور 26 يوليو، مدينة 6 أكتوبر، الجيزة",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "f3",
    name: "مستشفى كليوباترا (Cleopatra Hospital)",
    department: "مستشفى (Hospital)",
    province: "القاهرة (Cairo)",
    address: "شارع كليوباترا، مصر الجديدة، القاهرة",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "f4",
    name: "مستشفى السلام الدولي (As-Salam Int.)",
    department: "مستشفى (Hospital)",
    province: "الإسكندرية (Alexandria)",
    address: "كورنيش النيل، سيدي بشر، الإسكندرية",
    image: "https://images.unsplash.com/photo-1551887373-3f51da3d7123?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "f5",
    name: "مركز مجدي يعقوب للقلب (Magdi Yacoub Heart Foundation)",
    department: "مستشفى (Hospital)",
    province: "أسوان (Aswan)",
    address: "كورنيش النيل، أسوان",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "f6",
    name: "مستشفى كفر الشيخ العام (Kafr El Sheikh General)",
    department: "مستشفى (Hospital)",
    province: "كفر الشيخ (Kafr El Sheikh)",
    address: "شارع المستشفى، وسط البلد، كفر الشيخ",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
  },
  
  // Insurances
  {
    id: "i1",
    name: "التأمين الصحي الشامل (Universal Health Insurance)",
    department: "تأمين صحي (Insurance)",
    province: "بورسعيد (Port Said)",
    address: "الفرع الرئيسي لمنظومة التأمين الشامل، بورسعيد",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "i2",
    name: "بوبا مصر (Bupa Egypt)",
    department: "تأمين صحي (Insurance)",
    province: "القاهرة (Cairo)",
    address: "التجمع الخامس، شارع التسعين، القاهرة الجديدة",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "i3",
    name: "أليانز مصر (Allianz Egypt)",
    department: "تأمين صحي (Insurance)",
    province: "الجيزة (Giza)",
    address: "القرية الذكية، طريق الإسكندرية الصحراوي، الجيزة",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "i4",
    name: "الرعاية الصحية بنقابة المهندسين (Engineers Syndicate)",
    department: "تأمين صحي (Insurance)",
    province: "الإسكندرية (Alexandria)",
    address: "الشاطبي، مبنى النقابة، الإسكندرية",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "i5",
    name: "ميتلايف مصر (MetLife Egypt)",
    department: "تأمين صحي (Insurance)",
    province: "القاهرة (Cairo)",
    address: "المعادي، شارع اللاسلكي، القاهرة",
    image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&q=80&w=800",
  }
];

export const TIME_SLOTS = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "01:00 PM - 02:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
];
