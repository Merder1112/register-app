"use client";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  MenuItem,
} from "@mui/material";

// รายชื่อจังหวัด 77 จังหวัด
const provinces = [
  "กรุงเทพมหานคร","กระบี่","กาญจนบุรี","กาฬสินธุ์","กำแพงเพชร","ขอนแก่น","จันทบุรี","ฉะเชิงเทรา","ชลบุรี","ชัยนาท","ชัยภูมิ","ชุมพร","เชียงราย","เชียงใหม่","ตรัง","ตราด","ตาก","นครนายก","นครปฐม","นครพนม","นครราชสีมา","นครศรีธรรมราช","นครสวรรค์","นนทบุรี","นราธิวาส","น่าน","บุรีรัมย์","ปทุมธานี","ประจวบคีรีขันธ์","ปราจีนบุรี","ปัตตานี","พระนครศรีอยุธยา","พังงา","พัทลุง","พิจิตร","พิษณุโลก","เพชรบุรี","เพชรบูรณ์","แพร่","พะเยา","ภูเก็ต","มหาสารคาม","มุกดาหาร","แม่ฮ่องสอน","ยโสธร","ยะลา","ร้อยเอ็ด","ระนอง","ระยอง","ราชบุรี","ลพบุรี","ลำปาง","ลำพูน","เลย","ศรีสะเกษ","สกลนคร","สงขลา","สตูล","สมุทรปราการ","สมุทรสงคราม","สมุทรสาคร","สระแก้ว","สระบุรี","สิงห์บุรี","สุโขทัย","สุพรรณบุรี","สุราษฎร์ธานี","สุรินทร์","หนองคาย","หนองบัวลำภู","อ่างทอง","อุดรธานี","อุตรดิตถ์","อุทัยธานี","อุบลราชธานี","อำนาจเจริญ"
];

export default function SignupPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    birthDate: "",
    address: "",
    province: "",
    gender: "",
  });

  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    const newErrors: any = {};

    // ตรวจสอบอีเมล
    if (!form.email.includes("@")) {
      newErrors.email = "กรุณากรอกอีเมลที่ถูกต้อง";
    }

    // ตรวจสอบรหัสผ่าน (>=8 ตัว มีทั้งตัวอักษรและตัวเลข)
    if (form.password.length < 8) {
      newErrors.password = "รหัสผ่านต้องไม่น้อยกว่า 8 ตัวอักษร";
    } else if (!/[A-Za-z]/.test(form.password) || !/[0-9]/.test(form.password)) {
      newErrors.password = "รหัสผ่านต้องมีทั้งตัวเลขและตัวอักษร";
    }

    // ตรวจสอบชื่อ-นามสกุล
    if (!form.firstName) newErrors.firstName = "กรุณากรอกชื่อ";
    if (!form.lastName) newErrors.lastName = "กรุณากรอกนามสกุล";

    // ตรวจสอบวันเกิด
    if (!form.birthDate) {
      newErrors.birthDate = "กรุณากรอกวันเดือนปีเกิด";
    } else {
      const birth = new Date(form.birthDate);
      if (isNaN(birth.getTime())) {
        newErrors.birthDate = "วันเดือนปีเกิดไม่ถูกต้อง";
      }
    }

    // ตรวจสอบที่อยู่
    if (!form.address) newErrors.address = "กรุณากรอกที่อยู่";

    // ตรวจสอบจังหวัด
    if (!provinces.includes(form.province)) {
      newErrors.province = "กรุณาเลือกจังหวัดที่ถูกต้อง";
    }

    // ตรวจสอบเพศ
    if (!form.gender) newErrors.gender = "กรุณาเลือกเพศ";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      alert("ลงทะเบียนสำเร็จ!");
      console.log("ข้อมูลผู้ลงทะเบียน:", form);
    } else {
      alert("กรุณากรอกข้อมูลให้ถูกต้อง");
    }
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Card sx={{ maxWidth: 500, margin: "auto", my: 4 }}>
      <CardContent>
        <Typography variant="h5" align="center" gutterBottom>
          ฟอร์มลงทะเบียน
        </Typography>
        <TextField
          label="อีเมล"
          fullWidth
          margin="normal"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          error={!!errors.email}
          helperText={errors.email}
        />
        <TextField
          label="รหัสผ่าน"
          type="password"
          fullWidth
          margin="normal"
          value={form.password}
          onChange={(e) => handleChange("password", e.target.value)}
          error={!!errors.password}
          helperText={errors.password}
        />
        <TextField
          label="ชื่อ"
          fullWidth
          margin="normal"
          value={form.firstName}
          onChange={(e) => handleChange("firstName", e.target.value)}
          error={!!errors.firstName}
          helperText={errors.firstName}
        />
        <TextField
          label="นามสกุล"
          fullWidth
          margin="normal"
          value={form.lastName}
          onChange={(e) => handleChange("lastName", e.target.value)}
          error={!!errors.lastName}
          helperText={errors.lastName}
        />
        <TextField
          label="วันเดือนปีเกิด"
          type="date"
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
          value={form.birthDate}
          onChange={(e) => handleChange("birthDate", e.target.value)}
          error={!!errors.birthDate}
          helperText={errors.birthDate}
        />
        <TextField
          label="ที่อยู่"
          fullWidth
          margin="normal"
          value={form.address}
          onChange={(e) => handleChange("address", e.target.value)}
          error={!!errors.address}
          helperText={errors.address}
        />
        <TextField
          select
          label="จังหวัด"
          fullWidth
          margin="normal"
          value={form.province}
          onChange={(e) => handleChange("province", e.target.value)}
          error={!!errors.province}
          helperText={errors.province}
        >
          {provinces.map((p) => (
            <MenuItem key={p} value={p}>
              {p}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="เพศ"
          fullWidth
          margin="normal"
          value={form.gender}
          onChange={(e) => handleChange("gender", e.target.value)}
          error={!!errors.gender}
          helperText={errors.gender}
        >
          <MenuItem value="ชาย">ชาย</MenuItem>
          <MenuItem value="หญิง">หญิง</MenuItem>
          <MenuItem value="ไม่ระบุ">ไม่ระบุ</MenuItem>
        </TextField>

        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleSubmit}
        >
          ลงทะเบียน
        </Button>
      </CardContent>
    </Card>
  );
}
