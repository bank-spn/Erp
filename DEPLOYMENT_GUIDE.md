# คู่มือการ Deploy ระบบ ERP สำหรับร้านอาหาร

## ขั้นตอนการตั้งค่า Supabase

### 1. สร้างโปรเจกต์ Supabase
1. ไปที่ [https://supabase.com](https://supabase.com)
2. สร้างบัญชีใหม่หรือเข้าสู่ระบบ
3. คลิก "New Project"
4. เลือก Organization และใส่ชื่อโปรเจกต์
5. เลือก Region ที่ใกล้ที่สุด (แนะนำ Southeast Asia)
6. ตั้งรหัสผ่านฐานข้อมูล
7. คลิก "Create new project"

### 2. ตั้งค่าฐานข้อมูล
1. รอให้โปรเจกต์สร้างเสร็จ (ประมาณ 2-3 นาที)
2. ไปที่แท็บ "SQL Editor"
3. คัดลอกเนื้อหาจากไฟล์ `supabase_schema.sql`
4. วางในช่อง SQL Editor และกดปุ่ม "Run"
5. ตรวจสอบว่าตารางทั้งหมดถูกสร้างเรียบร้อยแล้ว

### 3. ดึงข้อมูลการเชื่อมต่อ
1. ไปที่แท็บ "Settings" > "API"
2. คัดลอก "Project URL"
3. คัดลอก "anon public" key
4. เก็บข้อมูลเหล่านี้ไว้สำหรับขั้นตอนถัดไป

## ขั้นตอนการ Deploy ผ่าน Netlify

### วิธีที่ 1: Deploy ผ่าน Netlify Dashboard (แนะนำ)

#### 1. เตรียมไฟล์
1. แตกไฟล์ zip ที่ได้รับ
2. สร้างไฟล์ `.env` ในโฟลเดอร์หลัก
3. เพิ่มข้อมูลการเชื่อมต่อ Supabase:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

#### 2. Upload ไฟล์ไปยัง Netlify
1. ไปที่ [https://netlify.com](https://netlify.com)
2. สร้างบัญชีใหม่หรือเข้าสู่ระบบ
3. คลิก "Add new site" > "Deploy manually"
4. ลากโฟลเดอร์โปรเจกต์ทั้งหมดมาวางในช่อง
5. รอให้ระบบ build และ deploy เสร็จ

#### 3. ตั้งค่า Environment Variables
1. ไปที่ Site settings > Environment variables
2. เพิ่มตัวแปรต่อไปนี้:
   - `VITE_SUPABASE_URL`: URL ของโปรเจกต์ Supabase
   - `VITE_SUPABASE_ANON_KEY`: Anon key ของโปรเจกต์ Supabase
3. คลิก "Save"
4. ไปที่ Deploys และคลิก "Trigger deploy" เพื่อ rebuild

### วิธีที่ 2: Deploy ผ่าน Git (สำหรับผู้ที่มีประสบการณ์)

#### 1. Push โค้ดไปยัง Git Repository
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-git-repository-url>
git push -u origin main
```

#### 2. เชื่อมต่อ Netlify กับ Git
1. ไปที่ Netlify Dashboard
2. คลิก "Add new site" > "Import an existing project"
3. เลือก Git provider (GitHub, GitLab, หรือ Bitbucket)
4. เลือก repository ที่ push ไว้
5. ตั้งค่า build settings:
   - Build command: `pnpm run build`
   - Publish directory: `dist`
6. เพิ่ม Environment variables ตามขั้นตอนข้างต้น
7. คลิก "Deploy site"

## การตั้งค่าเพิ่มเติม

### 1. Custom Domain (ถ้าต้องการ)
1. ไปที่ Site settings > Domain management
2. คลิก "Add custom domain"
3. ใส่ domain name ที่ต้องการ
4. ตั้งค่า DNS ตามคำแนะนำของ Netlify

### 2. HTTPS และ SSL
- Netlify จะตั้งค่า HTTPS ให้อัตโนมัติ
- ตรวจสอบว่า SSL certificate ถูกสร้างเรียบร้อยแล้ว

### 3. การตั้งค่า Redirects
- ไฟล์ `netlify.toml` ได้ตั้งค่า redirects ไว้แล้ว
- ทำให้ SPA routing ทำงานได้ถูกต้อง

## การทดสอบระบบ

### 1. ทดสอบการเชื่อมต่อฐานข้อมูล
1. เปิดเว็บไซต์ที่ deploy แล้ว
2. เปิด Developer Tools (F12)
3. ดูใน Console ว่ามี error เกี่ยวกับการเชื่อมต่อหรือไม่

### 2. ทดสอบฟังก์ชันต่างๆ
1. ทดสอบระบบ POS - เพิ่มสินค้าลงตะกร้า
2. ทดสอบระบบ Inventory - เพิ่ม/แก้ไขสินค้า
3. ทดสอบระบบ HRM - เพิ่มพนักงาน
4. ตรวจสอบว่าข้อมูลถูกบันทึกลงฐานข้อมูลหรือไม่

### 3. ทดสอบ Real-time Features
1. เปิดเว็บไซต์ใน 2 แท็บ
2. ทำการเปลี่ยนแปลงข้อมูลในแท็บหนึ่ง
3. ตรวจสอบว่าข้อมูลอัปเดตในอีกแท็บหรือไม่

## การแก้ไขปัญหาที่พบบ่อย

### 1. Build Failed
- ตรวจสอบ Node.js version (ต้องเป็น 18 หรือสูงกว่า)
- ตรวจสอบ package.json และ dependencies
- ดู build log เพื่อหาสาเหตุ

### 2. Environment Variables ไม่ทำงาน
- ตรวจสอบว่าชื่อตัวแปรขึ้นต้นด้วย `VITE_`
- ตรวจสอบว่าไม่มีช่องว่างในค่าตัวแปร
- Redeploy หลังจากเปลี่ยนแปลงตัวแปร

### 3. Database Connection Error
- ตรวจสอบ Supabase URL และ Key
- ตรวจสอบว่า RLS policies ถูกตั้งค่าถูกต้อง
- ตรวจสอบ CORS settings ใน Supabase

### 4. 404 Error เมื่อ Refresh หน้า
- ตรวจสอบว่าไฟล์ `netlify.toml` อยู่ในโฟลเดอร์หลัก
- ตรวจสอบ redirect rules

## การบำรุงรักษา

### 1. การสำรองข้อมูล
- Supabase มีการสำรองข้อมูลอัตโนมัติ
- สามารถ export ข้อมูลเพิ่มเติมได้ผ่าน Dashboard

### 2. การอัปเดตระบบ
- อัปเดตโค้ดใน Git repository
- Netlify จะ auto-deploy เมื่อมีการ push ใหม่

### 3. การตรวจสอบประสิทธิภาพ
- ใช้ Netlify Analytics เพื่อดูสถิติการใช้งาน
- ตรวจสอบ Supabase Dashboard สำหรับการใช้งานฐานข้อมูล

## การติดต่อสำหรับความช่วยเหลือ

หากพบปัญหาในการ deploy หรือใช้งาน:
1. ตรวจสอบ Console ของเบราว์เซอร์
2. ดู Network tab เพื่อตรวจสอบ API calls
3. ตรวจสอบ Supabase logs
4. ตรวจสอบ Netlify deploy logs

---

**หมายเหตุ:** คู่มือนี้อาจต้องปรับปรุงตามการเปลี่ยนแปลงของ Supabase และ Netlify ในอนาคต
