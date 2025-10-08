// Mock database for demonstration
// In production, this would connect to a real database

const users = [
  {
    id: 1,
    username: 'admin',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    name: 'ผู้ดูแลระบบ',
    email: 'admin@pointsystem.com',
    points: 1000,
    createdAt: new Date('2024-01-01')
  },
  {
    id: 2,
    username: 'user1',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    name: 'ผู้ใช้ทดสอบ',
    email: 'user1@pointsystem.com',
    points: 500,
    createdAt: new Date('2024-01-15')
  }
];

const rewards = [
  {
    id: 1,
    title: 'ส่วนลด 20% สำหรับอาหาร',
    description: 'รับส่วนลด 20% สำหรับการสั่งอาหารทุกประเภท ใช้ได้ที่ร้านอาหารที่เข้าร่วม',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
    points: 200,
    category: 'food',
    expiryDate: '2024-12-31',
    validityPeriod: '30 วัน',
    terms: [
      'ใช้ได้เฉพาะที่ร้านอาหารที่เข้าร่วม',
      'ไม่สามารถใช้ร่วมกับโปรโมชั่นอื่นได้',
      'ต้องแสดงโค้ดส่วนลดก่อนชำระเงิน'
    ],
    createdAt: new Date('2024-01-01')
  },
  {
    id: 2,
    title: 'ของขวัญชุดเครื่องเขียน',
    description: 'ชุดเครื่องเขียนสวยงาม พร้อมปากกาหลายสี และสมุดบันทึก',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop',
    points: 300,
    category: 'gift',
    expiryDate: '2024-11-30',
    validityPeriod: 'ไม่จำกัด',
    terms: [
      'รับของขวัญได้ที่เคาน์เตอร์บริการลูกค้า',
      'ต้องแสดงบัตรประชาชน',
      'ไม่สามารถแลกคืนเป็นเงินสดได้'
    ],
    createdAt: new Date('2024-01-05')
  },
  {
    id: 3,
    title: 'ส่วนลด 50% สำหรับเครื่องดื่ม',
    description: 'รับส่วนลด 50% สำหรับเครื่องดื่มทุกประเภท',
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop',
    points: 150,
    category: 'discount',
    expiryDate: '2024-10-31',
    validityPeriod: '7 วัน',
    terms: [
      'ใช้ได้เฉพาะเครื่องดื่ม',
      'ไม่รวมเครื่องดื่มแอลกอฮอล์',
      'ใช้ได้ 1 ครั้งต่อบัญชี'
    ],
    createdAt: new Date('2024-01-10')
  },
  {
    id: 4,
    title: 'บัตรกำนัล 500 บาท',
    description: 'บัตรกำนัลมูลค่า 500 บาท ใช้ได้ที่ร้านค้าที่เข้าร่วม',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
    points: 500,
    category: 'gift',
    expiryDate: '2024-12-31',
    validityPeriod: 'ไม่จำกัด',
    terms: [
      'ใช้ได้ที่ร้านค้าที่เข้าร่วมเท่านั้น',
      'ไม่สามารถแลกเป็นเงินสดได้',
      'บัตรกำนัลไม่สามารถโอนให้ผู้อื่นได้'
    ],
    createdAt: new Date('2024-01-15')
  },
  {
    id: 5,
    title: 'ส่วนลด 30% สำหรับเสื้อผ้า',
    description: 'รับส่วนลด 30% สำหรับเสื้อผ้าทุกประเภท',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
    points: 250,
    category: 'discount',
    expiryDate: '2024-09-30',
    validityPeriod: '14 วัน',
    terms: [
      'ใช้ได้เฉพาะเสื้อผ้า',
      'ไม่รวมเครื่องประดับ',
      'ใช้ได้ 1 ครั้งต่อบัญชี'
    ],
    createdAt: new Date('2024-01-20')
  }
];

const userRedemptions = new Map(); // userId -> Set of redeemed reward IDs

module.exports = {
  users,
  rewards,
  userRedemptions
};
