export default function ContactPage() {
return (
<main className="container mx-auto px-4 py-8">
<h1 className="font-heading text-5xl md:text-5xl font-extrabold mb-2">
Hubungi saya
</h1>
<div className="max-w-md mx-auto text-center">
<p className="mb-4">
Tertarik untuk berkolaborasi atau sekadar menyapa? Jangan ragu untuk
menghubungi saya melalui salah satu cara di bawah ini.
</p>
<p className="font-semibold">Email: <a href="mailto:halo@contoh.com"
className="text-blue-500 hover:underline">halo@contoh.com</a></p>
<p className="font-semibold">LinkedIn: <a href="#" className="text-blue-500
hover:underline">Budi Sanjaya</a></p>
</div>
</main>
);
}