import Link from 'next/link';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export default function Home() {
  return (
    <main className={`${inter.variable} font-sans min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white`}>
      <div className="text-center max-w-md space-y-6 animate-fade-in">
        {/* 中央 NestWallet 标题，美观卡片 */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20">
          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            NestWallet
          </h1>
          <p className="text-xl opacity-90 mb-6">
            探索组件库与智能合约
          </p>
          {/* 美观按钮 */}
          <Link
            href="http://localhost:6006"
            className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            打开 Storybook
          </Link>
        </div>
        <p className="text-sm opacity-70">
          运行 `pnpm run storybook` 以查看组件
        </p>
      </div>
    </main>
  );
}