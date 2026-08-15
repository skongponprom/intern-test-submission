# Bug Analysis & Security Review

1. **SQL Injection (Lines 14, 25):** มีการนำตัวแปรแทรกลงใน SQL String โดยตรง เสี่ยงต่อการถูกเจาะฐานข้อมูล -> แก้ไขโดยใช้ Parameterized Query ($1, $2)
2. **Sensitive Data Exposure (Line 31):** สะท้อน `password` กลับใน JSON Response -> แก้ไขโดยตัดข้อมูล password ออก
3. **Broken Authorization Check (Lines 8, 20):** ไคลเอนต์ส่ง `userRole` มาเองใน Body ทำให้ปลอมสิทธิ์ได้ -> ควรดึงสิทธิ์จาก Token/Session (req.user)
4. **Type Coercion (Line 20):** ใช้ `==` อาจเกิด Type Error -> แก้ไขเป็น `===` และแปลงชนิดข้อมูลเป็น Number
5. **Outdated Return Data (Line 30):** ส่งข้อมูล Object Task เดิมก่อนอัปเดตกลับไป -> แก้ไขโดยใช้ `RETURNING *` ในคำสั่ง UPDATE
