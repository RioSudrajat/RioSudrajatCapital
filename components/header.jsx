// File: components/header.jsx

import { checkUser } from "@/lib/checkUser";
import HeaderClient from "./HeaderClient"; // <-- Impor komponen klien yang baru

const Header = async () => {
  // 1. Jalankan fungsi server di sini. Aman.
  await checkUser();

  // 2. Render komponen klien yang berisi semua UI dan state.
  return <HeaderClient />;
};

export default Header;
