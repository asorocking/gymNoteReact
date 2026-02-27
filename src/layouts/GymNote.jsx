import { Link, Outlet } from 'react-router-dom';

// Это наш "невидимый" родитель
export default function GymNote() {

    // Здесь можно прописать общие функции, которые будут доступны всем
    const globalLog = (msg) => console.log(`[GymNote]: ${msg}`);

    return (
        <div className="min-h-screen bg-slate-900 text-white font-sans">
            {/* 1. Общая шапка (если нужна) */}
            <header className="p-4 border-b border-slate-800">
                <span className="text-orange-500 font-black text-xl">GYM NOTE</span>
            </header>

            {/* 2. Контентная область (сюда вставляются страницы) */}
            <main className="pb-24">
                <Outlet context={{ globalLog }} />
            </main>

            {/* 3. Общая навигация (Таб-бар) */}
            <nav className="fixed bottom-0 left-0 right-0 bg-slate-800/90 backdrop-blur-md border-t border-slate-700 p-4 flex justify-around">
                <Link to="/" className="flex flex-col items-center text-xs text-slate-400">
                    <span className="text-lg">📅</span> Дневник
                </Link>
                <Link to="/kbju" className="flex flex-col items-center text-xs text-slate-400">
                    <span className="text-lg">🥗</span> КБЖУ
                </Link>
                {/* Добавь сюда еще 3 ссылки для остальных страниц */}
            </nav>
        </div>
    );
}