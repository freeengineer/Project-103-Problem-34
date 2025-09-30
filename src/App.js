import Image from "next/image";
import { createContext, useContext, useState, useEffect } from "react";

// Aşağıdaki App bileşeni, kullanıcı oturum bilgilerini yöneten SessionContext oluşturuyor.
// Ancak şu anda oturum yönetimi statik ve kullanıcı giriş/çıkış işlemleri yok.
// Amacınız Context API ile oturum yönetimini daha işlevsel hale getirmek ve Tailwind CSS ile etkileşimi artırmak.

// ✅ SessionContext.Provider içinde oturum durumunu (session) yönetmek için bir useState ekleyin.
// ✅ Kullanıcı çıkış yaptığında session bilgisini null yaparak oturumu kapatma işlemini gerçekleştirin.
// ✅ Kullanıcı çıkış yaptığında avatar yerine "Giriş Yap" butonu gösterilsin ve butona tıklandığında sahte bir giriş işlemi gerçekleştirilsin (setSession({ name: "Namık Korona", initials: "NK" }) gibi).
// ✅ Kullanıcı giriş yaptıysa, Header bileşeninde avatarı ve adını gösterin, çıkış yapma butonu ekleyin.
// ✅ Kullanıcı giriş yapmadıysa, Avatar bileşeni yerine "Giriş Yap" butonu gösterin ve tıklanınca giriş işlemi başlasın.
// ✅ Oturum durumu değiştiğinde, Context sağlayıcısı içindeki bileşenlerin yeniden render olmasını sağlayın.

// Bonus:
// ✨ Avatarın üzerine gelindiğinde scale-110 transition-transform ile hafif büyüme efekti ekleyin.
// ✨ Kullanıcı giriş yaptığında "Hoş geldiniz, [isim]" şeklinde yukarıdan kayarak gelen bir bildirim gösterin (animate-slide-down).
// ✨ Çıkış butonu tıklanınca buton animate-spin ile kısa süreli dönsün ve ardından kaybolsun.
// ✨ Kullanıcı giriş yapmadığında avatar yerine boş bir çember ve giriş ikonuyla bir buton ekleyin (border border-gray-400 text-gray-600).
// ✨ Dark mode desteği ekleyerek, koyu temada avatar arka plan rengini bg-gray-700 yapın.
// ✨ Header'ı sabit hale getirerek (fixed top-0 w-full) sayfa kaydırıldığında sabit kalmasını sağlayın.

const SessionContext = createContext(null);

export default function App() {
  const [session, setSession] = useState(null);
  const [showWelcome, setShowWelcome] = useState(false);

  const login = () => {
    setSession({ name: "Namık Korona", initials: "NK" });
    setShowWelcome(true);
    setTimeout(() => setShowWelcome(false), 3000);
  };

  const logout = () => {
    setSession(null);
  };

  return (
    <SessionContext.Provider value={{ session, login, logout }}>
      <div className="bg-white dark:bg-gray-900 min-h-screen">
        {showWelcome && session && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 rounded bg-indigo-600 text-white px-4 py-2 animate-slide-down z-50">
            Hoş geldiniz, {session.name}
          </div>
        )}
        <Header />
        <Hero />
      </div>
    </SessionContext.Provider>
  );
}

function Header() {
  return (
    <header className="fixed top-0 w-full z-50">
      <nav
        className="flex items-center justify-between p-6 lg:px-8"
        aria-label="Global"
      >
        <Logo />
        <Avatar />
      </nav>
    </header>
  );
}

function Avatar() {
  const { session, login, logout } = useContext(SessionContext);

  if (!session) {
    return (
      <button
        onClick={login}
        className="flex items-center justify-center h-12 w-18 rounded-full border border-gray-400 text-gray-600 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700 transition-transform duration-200"
      >
        Login
      </button>
    );
  }

  return (
    <div className="flex items-center space-x-2 lg:flex-1 lg:justify-end">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-500 dark:bg-gray-700 transform transition-transform duration-200 hover:scale-110">
        <span className="text-lg font-medium leading-none text-white">
          {session.initials}
        </span>
      </span>
      <span className="text-indigo-300">{session.name}</span>
      <button
        onClick={logout}
        className="ml-4 text-sm font-semibold text-red-500 hover:animate-spin"
      >
        Log Out
      </button>
    </div>
  );
}

function Logo() {
  return (
    <div className="flex lg:flex-1">
      <a href="#" className="-m-1.5 p-1.5">
        <span className="sr-only">Şirketiniz</span>
        <Image
          className="h-8 w-auto"
          src="/mark.svg"
          alt="Tailwind Logo"
          width={500}
          height={500}
        />
      </a>
    </div>
  );
}

function Hero() {
  return (
    <div className="relative isolate px-6 pt-14 lg:px-8">
      <div
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
      <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
        <div className="hidden sm:mb-8 sm:flex sm:justify-center">
          <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-200 ring-2 ring-gray-300/10 hover:ring-gray-100/20">
            Bir sonraki finansman turumuzu duyuruyoruz.{" "}
            <a href="#" className="font-semibold text-gray-100">
              <span className="absolute inset-0" aria-hidden="true" />
              Daha fazla bilgi edinin <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-100 sm:text-6xl">
            Online işinizi zenginleştirecek veriler
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-400">
            Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui
            lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat
            fugiat aliqua.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="#"
              className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Başlamak için
            </a>
            <a
              href="#"
              className="text-sm font-semibold leading-6 text-gray-200 rounded-full ring-1 py-1 px-4"
            >
              Daha fazla bilgi edinin <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
      <div
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
    </div>
  );
}
