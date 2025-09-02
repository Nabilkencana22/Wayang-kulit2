"use client";
import React, { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Music2, ChevronRight, ChevronDown } from "lucide-react";

/*********************************
 * FIX: UI Primitives
 *********************************/
const cn = (...arr) => arr.filter(Boolean).join(" ");

const Button = ({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center rounded-xl font-medium transition focus:outline-none focus-visible:ring-2 ring-offset-2 ring-offset-amber-50 disabled:opacity-60 disabled:cursor-not-allowed";
  const variants = {
    primary:
      "bg-amber-700 text-amber-50 hover:bg-amber-800 focus-visible:ring-amber-600",
    secondary:
      "bg-amber-100 text-amber-900 hover:bg-amber-200 focus-visible:ring-amber-600",
    outline:
      "border border-amber-300 text-amber-800 hover:bg-amber-50 focus-visible:ring-amber-600",
    ghost: "text-amber-800 hover:bg-amber-50 focus-visible:ring-amber-600",
  };
  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-10 px-4",
    lg: "h-12 px-6 text-lg",
  };
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};

const Card = ({ className, children, ...props }) => (
  <div
    className={cn(
      "rounded-2xl border border-amber-200 bg-white/80 backdrop-blur shadow",
      className
    )}
    {...props}
  >
    {children}
  </div>
);
const CardHeader = ({ className, children }) => (
  <div className={cn("p-4 border-b border-amber-100", className)}>
    {children}
  </div>
);
const CardTitle = ({ className, children }) => (
  <h3 className={cn("text-lg font-semibold text-amber-900", className)}>
    {children}
  </h3>
);
const CardContent = ({ className, children }) => (
  <div className={cn("p-4", className)}>{children}</div>
);

const Input = forwardRef(({ className = "", ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "h-10 w-full rounded-xl border border-amber-200 bg-white/90 px-3 text-sm text-stone-800 placeholder-stone-400 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";

const Textarea = forwardRef(({ className = "", rows = 4, ...props }, ref) => (
  <textarea
    ref={ref}
    rows={rows}
    className={cn(
      "w-full rounded-xl border border-amber-200 bg-white/90 px-3 py-2 text-sm text-stone-800 placeholder-stone-400 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

/*********************************
 * Data
 *********************************/
const AMBIENCE =
  "https://cdn.pixabay.com/audio/2023/05/30/audio_9b6d3b6a6e.mp3";

const GALERI = [
  {
    id: 1,
    region: "Jawa",
    url: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?q=80&w=1200&auto=format&fit=crop",
    caption: "Wayang Kulit Jawa",
  },
  {
    id: 2,
    region: "Bali",
    url: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1200&auto=format&fit=crop",
    caption: "Wayang Kulit Bali",
  },
  {
    id: 3,
    region: "Jawa",
    url: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop",
    caption: "Gamelan & Blencong",
  },
  {
    id: 4,
    region: "Sunda",
    url: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=1200&auto=format&fit=crop",
    caption: "Detail Ukiran",
  },
];

const QUIZ = [
  {
    q: "Wayang Kulit diakui UNESCO sebagai Warisan Budaya pada tahun…",
    opts: ["1999", "2003", "2010"],
    a: 1,
  },
  {
    q: "Tokoh Punakawan yang terkenal karena kebijaksanaan rakyat adalah…",
    opts: ["Semar", "Petruk", "Gareng"],
    a: 0,
  },
  {
    q: "Instrumen pengiring utama pertunjukan Wayang adalah…",
    opts: ["Angklung", "Gamelan", "Sasando"],
    a: 1,
  },
];

const theme = {
  paper: "bg-white/80 backdrop-blur border border-amber-200",
  ring: "focus-visible:ring-amber-600",
};

/*********************************
 * Anim variants
 *********************************/
const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = {
  show: { transition: { staggerChildren: 0.08 } },
};



/*********************************
 * Navbar + Dark Mode
 *********************************/
function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return (
    <Button variant="ghost" onClick={() => setDark(!dark)}>
      {dark ? "☀️ Light" : "🌙 Dark"}
    </Button>
  );
}

function Navbar({ open, setOpen }) {
  const links = [
    ["home", "Beranda"],
    ["galeri", "Galeri"],
    ["game", "Game"],
    ["filosofi", "Filosofi"],
    ["merch", "Merchandise"],
    ["komunitas", "Komunitas"],
  ];
  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-20 text-stone-800 dark:text-stone-200">
        <div className={`mt-3 rounded-2xl shadow-lg ${theme.paper} px-4 py-3`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 shadow"
              />
              <div className="font-black tracking-wide text-amber-800 dark:text-amber-400">
                WAYANGKULIT.ID
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-2">
              {links.map(([id, label]) => (
                <motion.button
                  whileHover={{ scale: 1.07 }}
                  key={id}
                  className="px-4 py-2 rounded-md text-lg hover:text-amber-800 dark:hover:text-amber-400"
                  onClick={() =>
                    document
                      .getElementById(id)
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  {label}
                </motion.button>
              ))}
              <ThemeToggle />
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden flex items-center gap-2">
              <ThemeToggle />
              <Button variant="ghost" onClick={() => setOpen(!open)}>
                {open ? <X /> : <Menu />}
              </Button>
            </div>
          </div>

          {/* Mobile Dropdown */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden mt-2 flex flex-col gap-2"
              >
                {links.map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => {
                      setOpen(false);
                      document
                        .getElementById(id)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-left px-3 py-2 rounded-md hover:bg-amber-50 dark:hover:bg-stone-800"
                  >
                    {label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}


/*********************************
 * Audio toggle
 *********************************/
function AudioToggle() {
  const [on, setOn] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    if (on) ref.current.play().catch(() => {});
    else ref.current.pause();
  }, [on]);
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex items-center gap-2"
    >
      <audio ref={ref} loop src={AMBIENCE} />
      <Button variant="secondary" onClick={() => setOn(!on)}>
        {on ? "Matikan" : "Putar"}
      </Button>
    </motion.div>
  );
}

/*********************************
 * Sections
 *********************************/
function GaleriSection() {
  return (
    <section id="galeri" className="py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-black text-amber-900">Galeri Wayang</h2>
        </div>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {GALERI.map((it) => (
            <motion.div
              key={it.id}
              variants={fadeIn}
              whileHover={{ y: -4 }}
              className={cn(
                "rounded-2xl overflow-hidden shadow-lg",
                theme.paper
              )}
            >
              <img
                src={it.url}
                alt={it.caption}
                className="h-56 w-full object-cover"
              />
              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-stone-800">
                    {it.caption}
                  </div>
                  <div className="text-xs text-stone-500">{it.region}</div>
                </div>
                <Button variant="secondary" size="sm">
                  Lihat
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function QuizSection() {
  return (
    <section id="game" className="py-12">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-black text-amber-900">Game Edukasi</h2>
        <Quiz />
      </div>
    </section>
  );
}

function FilosofiSection() {
  return (
    <section id="filosofi" className="py-12">
      <div className="mx-auto max-w-4xl px-4">
        <h2 className="text-3xl font-black text-amber-900">Filosofi & Nilai</h2>
        <p className="text-stone-600">Klik untuk membuka hikmah singkat.</p>
        <FilosofiComp />
      </div>
    </section>
  );
}

function MerchSection() {
  return (
    <section id="merch" className="py-12">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-black text-amber-900">Merchandise</h2>
        <MerchandiseComp />
      </div>
    </section>
  );
}

function KomunitasSection() {
  return (
    <section id="komunitas" className="py-12">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-3xl font-black text-amber-900">
          Komunitas & Acara
        </h2>
        <KomunitasComp />
      </div>
    </section>
  );
}

/*********************************
 * Widgets
 *********************************/
function Quiz() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [show, setShow] = useState(false);
  const item = QUIZ[step];

  const choose = (i) => {
    if (show) return;
    const correct = i === item.a;
    setScore((s) => s + (correct ? 1 : 0));
    setShow(true);
    setTimeout(() => {
      setShow(false);
      setStep((s) => (s + 1) % QUIZ.length);
    }, 900);
  };

  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="mt-6"
    >
      <div className="text-lg font-medium text-stone-800">{item.q}</div>
      <div className="mt-3 grid sm:grid-cols-3 gap-3">
        {item.opts.map((opt, i) => (
          <motion.button
            key={i}
            onClick={() => choose(i)}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "p-3 rounded-xl border text-left",
              show
                ? i === item.a
                  ? "bg-green-100 border-green-300"
                  : "bg-red-50 border-red-200"
                : "hover:bg-amber-50 border-amber-200"
            )}
          >
            {opt}
          </motion.button>
        ))}
      </div>
      <div className="mt-3 text-stone-600">
        Skor: <strong className="text-amber-800">{score}</strong>
      </div>
    </motion.div>
  );
}

function FilosofiComp() {
  const [open, setOpen] = useState("semar");
  const items = [
    {
      key: "semar",
      title: "Semar — Kebijaksanaan Rakyat",
      content: "Kerendahan hati membuka jalan pada kebenaran.",
    },
    {
      key: "arjuna",
      title: "Arjuna — Fokus & Disiplin",
      content: "Ketenangan adalah busur, konsistensi adalah anak panah.",
    },
    {
      key: "yudhistira",
      title: "Yudhistira — Kejujuran & Dharma",
      content: "Keputusan adil sering kali paling sunyi.",
    },
  ];
  return (
    <div className="mt-6 grid gap-3">
      {items.map((it) => {
        const expanded = open === it.key;
        return (
          <motion.div
            key={it.key}
            layout
            onClick={() => setOpen(expanded ? "" : it.key)}
            className={cn(
              "cursor-pointer rounded-2xl border p-4",
              expanded
                ? "bg-amber-50 border-amber-200"
                : "bg-white border-amber-100"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="font-semibold text-amber-900">{it.title}</div>
              <div>{expanded ? <ChevronDown /> : <ChevronRight />}</div>
            </div>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 text-stone-700"
                >
                  {it.content}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

function MerchandiseComp() {
  const items = [
    {
      id: "mini",
      name: "Miniatur Wayang",
      price: 180000,
      img: "https://picsum.photos/seed/merch1/400/300",
    },
    {
      id: "kaos",
      name: "Kaos Wayang",
      price: 125000,
      img: "https://picsum.photos/seed/merch2/400/300",
    },
    {
      id: "poster",
      name: "Poster Arjuna",
      price: 65000,
      img: "https://picsum.photos/seed/merch3/400/300",
    },
  ];
  const [cart, setCart] = useState([]);
  const add = (it) => setCart((c) => [...c, it]);
  const total = useMemo(() => cart.reduce((s, it) => s + it.price, 0), [cart]);
  return (
    <div className="mt-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((it) => (
          <motion.div
            key={it.id}
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <Card className="bg-white/80">
              <CardHeader>
                <CardTitle>{it.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <img
                  src={it.img}
                  className="rounded-xl h-40 w-full object-cover"
                  alt={it.name}
                />
                <div className="mt-3 flex items-center justify-between">
                  <div className="font-semibold text-amber-900">
                    Rp {it.price.toLocaleString("id-ID")}
                  </div>
                  <Button onClick={() => add(it)}>Tambah</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      {cart.length > 0 && (
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-6 left-0 right-0"
        >
          <div className="mx-auto max-w-2xl px-4">
            <div className="rounded-2xl shadow-2xl border border-amber-200 bg-white/90 backdrop-blur p-4 flex items-center justify-between">
              <div className="text-sm text-stone-700">
                {cart.length} item •{" "}
                <strong className="text-amber-900">
                  Total Rp {total.toLocaleString("id-ID")}
                </strong>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setCart([])}>
                  Bersihkan
                </Button>
                <Button>Checkout</Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function KomunitasComp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <div className="mt-6 grid md:grid-cols-2 gap-6">
      <div className="bg-white/80 p-4 rounded-2xl">
        <h3 className="font-semibold mb-2">Daftar Komunitas</h3>
        {!sent ? (
          <form onSubmit={submit} className="grid gap-3">
            <Input
              placeholder="Nama"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Textarea
              placeholder="Pesan (opsional)"
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
            />
            <Button type="submit" className="bg-amber-700">
              Gabung
            </Button>
          </form>
        ) : (
          <div className="text-green-700">
            Terima kasih, {name}! Permintaan bergabung telah dikirim.
          </div>
        )}
      </div>
      <div className="bg-white/80 p-4 rounded-2xl">
        <h3 className="font-semibold mb-2">Jadwal Pertunjukan (Contoh)</h3>
        <ul className="text-sm text-stone-700 grid gap-2">
          <li className="flex items-center justify-between">
            <span>Sabtu, 6 Sept — Alun-alun Solo</span>
            <span className="text-amber-800 font-medium">19:30 WIB</span>
          </li>
          <li className="flex items-center justify-between">
            <span>Minggu, 14 Sept — Taman Budaya Yogyakarta</span>
            <span className="text-amber-800 font-medium">19:00 WIB</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

/*********************************
 * Main Page
 *********************************/
export default function WayangKulitWebsite() {
  const [open, setOpen] = useState(false);

  // DEV sanity checks ("test cases")
  useEffect(() => {
    // Check GALERI structure
    console.assert(
      Array.isArray(GALERI) && GALERI.length >= 1,
      "GALERI must be a non-empty array"
    );
    const ids = new Set();
    GALERI.forEach((g) => {
      console.assert(
        g.id != null && !ids.has(g.id),
        "GALERI id must be unique"
      );
      ids.add(g.id);
      console.assert(!!g.url && !!g.caption, "GALERI item needs url & caption");
    });
    // Check QUIZ answers are within options
    QUIZ.forEach((q) => {
      console.assert(
        q.a >= 0 && q.a < q.opts.length,
        "QUIZ answer index out of range"
      );
    });
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-amber-200/60 selection:text-stone-900">
      <Navbar open={open} setOpen={setOpen} />
      <main className="pt-28">
        {/* HERO */}
        <section
          id="home"
          className="pt-12 pb-12 bg-gradient-to-b from-amber-100 via-amber-50 to-white"
        >
          <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ x: -60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-black text-amber-900">
                Wayang Kulit: Cermin Kehidupan Nusantara
              </h1>
              <p className="mt-4 text-stone-700/90">
                Jelajahi sejarah, tokoh, dan nilai-nilai filosofis dalam
                pertunjukan wayang. Coba mainkan wayang digital, dengarkan
                gamelan, ikut kuis, hingga belanja merchandise otentik.
              </p>
              <div className="mt-6 flex gap-3">
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Button
                    onClick={() =>
                      document
                        .getElementById("galeri")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    Mulai Jelajah
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Button
                    variant="outline"
                    onClick={() =>
                      document
                        .getElementById("game")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    Main Game
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-2xl ring-1 ring-amber-200">
                <img
                  src="https://images.unsplash.com/photo-1535905496755-26ae35d0ae54?q=80&w=1600&auto=format&fit=crop"
                  className="h-full w-full object-cover hover:scale-105 transition-transform"
                  alt="wayang"
                />
              </div>
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-3 p-3 rounded-2xl bg-white/90 shadow-xl border border-amber-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <Music2 className="h-5 w-5 text-amber-700" />
                  <span className="text-sm">Putar ambience gamelan</span>
                </div>
                <AudioToggle />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Other sections */}
        <GaleriSection />
        <QuizSection />
        <FilosofiSection />
        <MerchSection />
        <KomunitasSection />

        <footer className="py-10 bg-amber-900 text-amber-50">
          <div className="mx-auto max-w-7xl px-4 text-sm">
            © {new Date().getFullYear()} Wayangkulit.id
          </div>
        </footer>
      </main>
    </div>
  );
}
