export default function Home() {
  return (
    <main className="min-h-dvh flex items-center justify-center p-8">
      <div className="max-w-xl space-y-4 text-center">
        <h1 className="text-3xl font-bold">NestWallet POC</h1>
        <p className="text-gray-600">Tailwind 已接通 ✅</p>
        <a
          href="/ui"
          className="inline-block rounded-xl bg-black px-4 py-2 text-white hover:opacity-90"
        >
          去看 UI 演示页
        </a>
      </div>
    </main>
  );
}