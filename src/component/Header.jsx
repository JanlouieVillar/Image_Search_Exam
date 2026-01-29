function Header() {
  return (
    <div className="flex items-center justify-between mb-10">
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-black to white flex items-center justify-center font-bold text-semiwhite">
          AI
        </div>

        <div>
          <p className="text-xs tracking-widest text-emerald-200">SPEEDPICS</p>
          <h2 className="font-semibold"></h2> Jan-Louie Villar
        </div>
      </div>

      <button className="px-5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md hover:bg-white/20 transition">
        Collections
      </button>
    </div>
  );
}

export default Header;
