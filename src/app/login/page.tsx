import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { LoginForm } from "@/components/login-form";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await getAdminSession()) redirect("/admin");
  return <main className="auth-shell"><a className="brand" href="/" aria-label="Kembali ke Waroeng Tops"><span className="brand-icon">W</span><span>Waroeng <strong>Tops</strong></span></a><section className="auth-card"><p className="eyebrow">AREA PENGELOLA</p><h1>Selamat datang</h1><p className="auth-copy">Masuk untuk mengelola produk waroeng.</p><LoginForm /></section><a className="back-link" href="/">← Kembali ke daftar harga</a></main>;
}