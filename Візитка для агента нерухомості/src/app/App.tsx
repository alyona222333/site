import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Phone,
  Mail,
  MapPin,
  Home,
  TrendingUp,
  FileText,
  Search,
  Award,
  Key,
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  ArrowRight,
  Check,
} from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import agentPhoto from "../imports/_____.png";

// {/* MARKER-MAKE-KIT-INVOKED */}

/* ─── PALETTE ────────────────────────────────────────────
   Harmonised with the agent photo:
   dark hair · black top · warm neutral skin → deep aubergine-
   black base + warm champagne-copper accent + creamy whites   */
const DARK = "#1C1925"; // deep aubergine-black
const ACCENT = "#C4906E"; // warm champagne-copper
const LIGHT = "#FAF7F3"; // warm off-white
const MUTED = "#8B817B"; // warm grey
const CARD = "#FFFFFF";
/* ─────────────────────────────────────────────────────── */

type Lang = "uk" | "en" | "ru";

/* ─── TRANSLATIONS ─────────────────────────────────────── */
const T = {
  uk: {
    nav: {
      about: "Про мене",
      services: "Послуги",
      portfolio: "Об'єкти",
      gallery: "Галерея",
      contact: "Контакти",
    },
    hero: {
      badge: "Сертифікована ріелторка",
      h1a: "Знайдіть свій",
      h1b: "ідеальний дім",
      sub: "Понад 10 років досвіду в преміальній нерухомості України. Ваш спокій та вигода — моя першочергова мета.",
      cta1: "Безкоштовна консультація",
      cta2: "Мої об'єкти",
    },
    about: {
      label: "Про мене",
      name: "Лідія Стеценко",
      role: "Ріелторка · Інвестиційна консультантка",
      p1: "Я — ваш особистий гід у світі нерухомості. Понад десять років я допомагаю людям купувати, продавати та інвестувати в нерухомість грамотно та безпечно.",
      p2: "Кожна угода — це не просто транзакція. Це важливий момент вашого життя, і я ставлюся до нього відповідально: від першої зустрічі до підписання у нотаріуса.",
      s1v: "300+",
      s1l: "Закритих угод",
      s2v: "10+",
      s2l: "Років досвіду",
      s3v: "98%",
      s3l: "Задоволених клієнтів",
      s4v: "$2B+",
      s4l: "Обсяг угод",
    },
    services: {
      label: "Послуги",
      h2a: "Повний спектр послуг",
      h2b: "з нерухомості",
      foot: "Повний супровід на кожному етапі угоди.",
      items: [
        {
          icon: "Search",
          t: "Підбір нерухомості",
          d: "Знайду найкращий варіант під ваш бюджет та побажання серед усіх актуальних пропозицій ринку.",
        },
        {
          icon: "Home",
          t: "Продаж об'єктів",
          d: "Маркетинг, фотосесія, показ та повний супровід угоди від першого контакту до нотаріуса.",
        },
        {
          icon: "FileText",
          t: "Юридичний супровід",
          d: "Перевірка документів, виявлення ризиків та безпечне оформлення угоди під ключ.",
        },
        {
          icon: "TrendingUp",
          t: "Інвестиційні консультації",
          d: "Аналіз ринку, оцінка дохідності та підбір об'єктів для максимально вигідного вкладення.",
        },
        {
          icon: "Award",
          t: "Оцінка нерухомості",
          d: "Точна ринкова оцінка об'єкта для продажу, банківського кредиту або особистого планування.",
        },
        {
          icon: "Key",
          t: "Оренда",
          d: "Допомога у здачі в оренду та знятті нерухомості з перевіркою сторін і складанням договору.",
        },
      ],
    },
    portfolio: {
      label: "Продані об'єкти",
      h2: "Останні угоди",
      sold: "Продано",
      items: [
        {
          price: "€185 000",
          area: "92 м²",
          type: "3-кімн. квартира",
          loc: "Київ, Печерськ",
          desc: "Преміальні апартаменти з панорамним видом на Дніпро, закриті за 12 днів.",
        },
        {
          price: "$320 000",
          area: "210 м²",
          type: "Приватний будинок",
          loc: "Київ, Конча-Заспа",
          desc: "Котедж з ділянкою, гаражем і басейном — повна угода під ключ.",
        },
        {
          price: "€95 000",
          area: "58 м²",
          type: "2-кімн. квартира",
          loc: "Львів, Центр",
          desc: "Відреставрована квартира в центрі Львова, інвестиційна покупка.",
        },
        {
          price: "$210 000",
          area: "140 м²",
          type: "Офісне приміщення",
          loc: "Київ, Поділ",
          desc: "Комерційна нерухомість з орендним доходом 8% річних.",
        },
      ],
    },
    gallery: {
      label: "Галерея",
      h2: "Нерухомість, яку я представляю",
    },
    contact: {
      label: "Контакти",
      h2a: "Почнімо",
      h2b: "розмову",
      sub: "Залиште заявку — я відповім протягом кількох годин та допоможу знайти найкраще рішення для вас.",
      namePh: "Ваше ім'я",
      phonePh: "Ваш номер телефону",
      msgPh: "Опишіть ваш запит або питання",
      send: "Надіслати заявку",
      or: "Або зв'яжіться напряму",
      thanks: "Дякую! Зв'яжуся з вами найближчим часом.",
    },
    footer: {
      copy: "© 2025 Лідія Стеценко. Всі права захищені.",
      tag: "Нерухомість — моя справа. Ваш результат — мій пріоритет.",
    },
  },
  en: {
    nav: {
      about: "About",
      services: "Services",
      portfolio: "Portfolio",
      gallery: "Gallery",
      contact: "Contact",
    },
    hero: {
      badge: "Certified Realtor",
      h1a: "Find your",
      h1b: "perfect home",
      sub: "Over 10 years of experience in premium Ukrainian real estate. Your peace of mind and benefit are my top priority.",
      cta1: "Free Consultation",
      cta2: "View Properties",
    },
    about: {
      label: "About Me",
      name: "Lidia Stetsenko",
      role: "Realtor · Investment Consultant",
      p1: "I am your personal guide in the world of real estate. For over ten years I have been helping people buy, sell and invest in property wisely and safely.",
      p2: "Every transaction is more than just a deal — it's an important moment in your life, and I treat it with full responsibility: from the first meeting to the notary signing.",
      s1v: "300+",
      s1l: "Deals Closed",
      s2v: "10+",
      s2l: "Years Experience",
      s3v: "98%",
      s3l: "Satisfied Clients",
      s4v: "$2B+",
      s4l: "Transaction Volume",
    },
    services: {
      label: "Services",
      h2a: "Full range of",
      h2b: "real estate services",
      foot: "Full support at every stage of the deal.",
      items: [
        {
          icon: "Search",
          t: "Property Search",
          d: "I'll find the best option for your budget and preferences from all current market listings.",
        },
        {
          icon: "Home",
          t: "Property Sales",
          d: "Marketing, photography, showings and full deal support from first contact to notary.",
        },
        {
          icon: "FileText",
          t: "Legal Support",
          d: "Document verification, risk assessment and secure transaction processing.",
        },
        {
          icon: "TrendingUp",
          t: "Investment Consulting",
          d: "Market analysis, yield assessment and property selection for maximum profitability.",
        },
        {
          icon: "Award",
          t: "Property Valuation",
          d: "Accurate market valuation for sale, bank mortgage, or personal financial planning.",
        },
        {
          icon: "Key",
          t: "Rentals",
          d: "Help with renting out or finding rental property with tenant screening and contract.",
        },
      ],
    },
    portfolio: {
      label: "Sold Properties",
      h2: "Recent Deals",
      sold: "Sold",
      items: [
        {
          price: "€185,000",
          area: "92 m²",
          type: "3-room Apartment",
          loc: "Kyiv, Pechersk",
          desc: "Premium apartment with panoramic Dnipro views, closed in 12 days.",
        },
        {
          price: "$320,000",
          area: "210 m²",
          type: "Private House",
          loc: "Kyiv, Koncha-Zaspa",
          desc: "Cottage with plot, garage and pool — full turnkey transaction.",
        },
        {
          price: "€95,000",
          area: "58 m²",
          type: "2-room Apartment",
          loc: "Lviv, City Center",
          desc: "Restored apartment in Lviv center, investment purchase.",
        },
        {
          price: "$210,000",
          area: "140 m²",
          type: "Office Space",
          loc: "Kyiv, Podil",
          desc: "Commercial property with 8% annual rental yield.",
        },
      ],
    },
    gallery: { label: "Gallery", h2: "Properties I Represent" },
    contact: {
      label: "Contact",
      h2a: "Let's start",
      h2b: "a conversation",
      sub: "Leave a request — I'll respond within a few hours and help you find the best solution.",
      namePh: "Your Name",
      phonePh: "Your Phone Number",
      msgPh: "Describe your request or question",
      send: "Send Request",
      or: "Or contact me directly",
      thanks: "Thank you! I'll be in touch shortly.",
    },
    footer: {
      copy: "© 2025 Lidia Stetsenko. All rights reserved.",
      tag: "Real estate is my profession. Your result is my priority.",
    },
  },
  ru: {
    nav: {
      about: "Обо мне",
      services: "Услуги",
      portfolio: "Объекты",
      gallery: "Галерея",
      contact: "Контакты",
    },
    hero: {
      badge: "Сертифицированный риелтор",
      h1a: "Найдите своё",
      h1b: "идеальное жильё",
      sub: "Более 10 лет опыта в премиальной недвижимости Украины. Ваш покой и выгода — моя главная цель.",
      cta1: "Бесплатная консультация",
      cta2: "Мои объекты",
    },
    about: {
      label: "Обо мне",
      name: "Лидия Стеценко",
      role: "Риелтор · Инвестиционный консультант",
      p1: "Я — ваш личный гид в мире недвижимости. Более десяти лет я помогаю людям покупать, продавать и инвестировать в недвижимость грамотно и безопасно.",
      p2: "Каждая сделка — это не просто транзакция. Это важный момент в вашей жизни, и я отношусь к нему с полной ответственностью: от первой встречи до подписания у нотариуса.",
      s1v: "300+",
      s1l: "Закрытых сделок",
      s2v: "10+",
      s2l: "Лет опыта",
      s3v: "98%",
      s3l: "Довольных клиентов",
      s4v: "$2B+",
      s4l: "Объём сделок",
    },
    services: {
      label: "Услуги",
      h2a: "Полный спектр услуг",
      h2b: "по недвижимости",
      foot: "Полное сопровождение на каждом этапе сделки.",
      items: [
        {
          icon: "Search",
          t: "Подбор недвижимости",
          d: "Найду лучший вариант под ваш бюджет и пожелания среди всех актуальных предложений рынка.",
        },
        {
          icon: "Home",
          t: "Продажа объектов",
          d: "Маркетинг, фотосессия, показы и полное сопровождение сделки от первого звонка до нотариуса.",
        },
        {
          icon: "FileText",
          t: "Юридическое сопровождение",
          d: "Проверка документов, выявление рисков и безопасное оформление сделки под ключ.",
        },
        {
          icon: "TrendingUp",
          t: "Инвестиционные консультации",
          d: "Анализ рынка, оценка доходности и подбор объектов для максимально выгодного вложения.",
        },
        {
          icon: "Award",
          t: "Оценка недвижимости",
          d: "Точная рыночная оценка объекта для продажи, банковского кредита или личного планирования.",
        },
        {
          icon: "Key",
          t: "Аренда",
          d: "Помощь в сдаче и снятии недвижимости в аренду с проверкой сторон и составлением договора.",
        },
      ],
    },
    portfolio: {
      label: "Проданные объекты",
      h2: "Последние сделки",
      sold: "Продано",
      items: [
        {
          price: "€185 000",
          area: "92 м²",
          type: "3-комн. квартира",
          loc: "Киев, Печерск",
          desc: "Премиальные апартаменты с панорамным видом на Днепр, закрыты за 12 дней.",
        },
        {
          price: "$320 000",
          area: "210 м²",
          type: "Частный дом",
          loc: "Киев, Конча-Заспа",
          desc: "Коттедж с участком, гаражом и бассейном — полная сделка под ключ.",
        },
        {
          price: "€95 000",
          area: "58 м²",
          type: "2-комн. квартира",
          loc: "Львов, Центр",
          desc: "Отреставрированная квартира в центре Львова, инвестиционная покупка.",
        },
        {
          price: "$210 000",
          area: "140 м²",
          type: "Офисное помещение",
          loc: "Киев, Подол",
          desc: "Коммерческая недвижимость с арендным доходом 8% годовых.",
        },
      ],
    },
    gallery: {
      label: "Галерея",
      h2: "Недвижимость, которую я представляю",
    },
    contact: {
      label: "Контакты",
      h2a: "Начнём",
      h2b: "разговор",
      sub: "Оставьте заявку — отвечу в течение нескольких часов и помогу найти лучшее решение для вас.",
      namePh: "Ваше имя",
      phonePh: "Ваш номер телефона",
      msgPh: "Опишите ваш запрос или вопрос",
      send: "Отправить заявку",
      or: "Или свяжитесь напрямую",
      thanks: "Спасибо! Свяжусь с вами в ближайшее время.",
    },
    footer: {
      copy: "© 2025 Лидия Стеценко. Все права защищены.",
      tag: "Недвижимость — моё дело. Ваш результат — мой приоритет.",
    },
  },
};

/* ─── IMAGES ──────────────────────────────────────────── */
const HERO_BG =
  "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=1800&h=1000&fit=crop&auto=format";

const PROP_IMGS = [
  "https://images.unsplash.com/photo-1565623833408-d77e39b88af6?w=700&h=460&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1599777560450-e462cffc5368?w=700&h=460&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1611094016919-36b65678f3d6?w=700&h=460&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1762117360871-f11fbad00ee1?w=700&h=460&fit=crop&auto=format",
];

const GALLERY = [
  {
    url: "https://images.unsplash.com/photo-1757924461488-ef9ad0670978?w=900&h=600&fit=crop&auto=format",
    cols: 2,
    rows: 1,
  },
  {
    url: "https://images.unsplash.com/photo-1702411200201-3061d0eea802?w=600&h=600&fit=crop&auto=format",
    cols: 1,
    rows: 1,
  },
  {
    url: "https://images.unsplash.com/photo-1610276173132-c47d148ab626?w=600&h=600&fit=crop&auto=format",
    cols: 1,
    rows: 1,
  },
  {
    url: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=900&h=600&fit=crop&auto=format",
    cols: 2,
    rows: 1,
  },
  {
    url: "https://images.unsplash.com/photo-1565623833408-d77e39b88af6?w=600&h=600&fit=crop&auto=format",
    cols: 1,
    rows: 1,
  },
];

/* ─── ICONS ───────────────────────────────────────────── */
const ICONS: Record<string, React.ReactNode> = {
  Search: <Search className="w-5 h-5" />,
  Home: <Home className="w-5 h-5" />,
  FileText: <FileText className="w-5 h-5" />,
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
  Key: <Key className="w-5 h-5" />,
};

/* ─── HELPERS ─────────────────────────────────────────── */
function goTo(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth" });
}

function SectionLabel({
  text,
  light = false,
}: {
  text: string;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span
        className="block w-7 h-px"
        style={{ background: ACCENT }}
      />
      <span
        className="text-xs uppercase tracking-[0.22em]"
        style={{ color: light ? ACCENT : ACCENT }}
      >
        {text}
      </span>
    </div>
  );
}

/* ─── FORMSPREE ──────────────────────────────────────────
   1. Зайдіть на https://formspree.io та зареєструйтесь
   2. Натисніть «New Form», вкажіть dianatopmanager@outlook.com
   3. Підтвердіть email
   4. Скопіюйте ID форми (виглядає як «abcd1234»)
   5. Вставте його нижче замість YOUR_FORM_ID              */
const FORMSPREE_ID = "YOUR_FORM_ID";
/* ─────────────────────────────────────────────────────── */

/* ══════════════════════════════════════════════════════ */
export default function App() {
  const [lang, setLang] = useState<Lang>("uk");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    msg: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "28%"],
  );

  const t = T[lang];

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(false);
    setSending(true);
    try {
      const res = await fetch(
        `https://formspree.io/f/${FORMSPREE_ID}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            phone: form.phone,
            message: form.msg,
          }),
        },
      );
      if (res.ok) {
        setSent(true);
        setForm({ name: "", phone: "", msg: "" });
        setTimeout(() => setSent(false), 6000);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  const navLinks = [
    "about",
    "services",
    "portfolio",
    "gallery",
    "contact",
  ] as const;

  return (
    <div
      style={{
        fontFamily: "'Inter',sans-serif",
        background: LIGHT,
        color: DARK,
      }}
    >
      {/* ══ NAVBAR ══ */}
      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? `rgba(28,25,37,0.96)`
            : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled
            ? `1px solid rgba(196,144,110,0.18)`
            : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-[66px]">
          <button
            onClick={() => goTo("hero")}
            style={{
              fontFamily: "'Playfair Display',serif",
              color: scrolled ? ACCENT : "#fff",
              letterSpacing: "0.22em",
              fontSize: "1.05rem",
            }}
          >
            STETSENKO
          </button>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((k) => (
              <button
                key={k}
                onClick={() => goTo(k)}
                className="text-sm tracking-wide transition-colors"
                style={{ color: "rgba(255,255,255,0.75)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = ACCENT)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color =
                    "rgba(255,255,255,0.75)")
                }
              >
                {t.nav[k]}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            {(["uk", "en", "ru"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className="px-2 py-1 text-xs uppercase tracking-widest transition-all"
                style={{
                  color:
                    lang === l
                      ? ACCENT
                      : "rgba(255,255,255,0.4)",
                  fontWeight: lang === l ? 600 : 400,
                  borderBottom:
                    lang === l
                      ? `1px solid ${ACCENT}`
                      : "1px solid transparent",
                }}
              >
                {l}
              </button>
            ))}
            <button
              className="lg:hidden p-1.5 ml-1 text-white"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {open && (
          <div
            className="lg:hidden flex flex-col px-6 py-5 gap-5 border-t"
            style={{
              background: "rgba(28,25,37,0.98)",
              borderColor: `rgba(196,144,110,0.15)`,
            }}
          >
            {navLinks.map((k) => (
              <button
                key={k}
                onClick={() => {
                  goTo(k);
                  setOpen(false);
                }}
                className="text-sm text-left tracking-wide"
                style={{ color: "rgba(255,255,255,0.72)" }}
              >
                {t.nav[k]}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ══ HERO ══ */}
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-screen flex items-end overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BG})`, y: bgY }}
        />
        {/* Warm tinted overlay — left heavy so text pops */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(108deg, rgba(28,25,37,0.93) 0%, rgba(28,25,37,0.68) 48%, rgba(28,25,37,0.28) 100%)",
          }}
        />

        <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 pb-20 pt-36 grid lg:grid-cols-2 gap-12 items-end">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-7 text-xs uppercase tracking-widest"
              style={{
                border: `1px solid ${ACCENT}`,
                color: ACCENT,
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: ACCENT }}
              />
              {t.hero.badge}
            </div>

            <h1
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(2.6rem,6vw,4.8rem)",
                lineHeight: 1.07,
                color: "#fff",
              }}
            >
              {t.hero.h1a}
              <br />
              <em
                style={{ color: ACCENT, fontStyle: "italic" }}
              >
                {t.hero.h1b}
              </em>
            </h1>

            <p
              className="mt-6 mb-10 max-w-lg leading-relaxed"
              style={{
                color: "rgba(255,255,255,0.62)",
                fontSize: "1.04rem",
              }}
            >
              {t.hero.sub}
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => goTo("contact")}
                className="flex items-center gap-2 px-7 py-3.5 text-sm font-semibold tracking-wide transition-opacity hover:opacity-88"
                style={{ background: ACCENT, color: DARK }}
              >
                {t.hero.cta1} <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => goTo("portfolio")}
                className="px-7 py-3.5 text-sm tracking-wide text-white border transition-all hover:bg-white/10"
                style={{ borderColor: "rgba(255,255,255,0.3)" }}
              >
                {t.hero.cta2}
              </button>
            </div>
          </motion.div>
        </div>

        <button
          onClick={() => goTo("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity hover:opacity-80"
          style={{ color: "rgba(255,255,255,0.35)" }}
        >
          <span className="text-xs uppercase tracking-[0.2em]">
            scroll
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      </section>

      {/* ══ ABOUT ══ */}
      <section
        id="about"
        className="py-24 lg:py-32 overflow-hidden"
        style={{ background: CARD }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Decorative warm frame */}
            <div
              className="absolute -top-4 -left-4 w-full h-full"
              style={{
                border: `1px solid ${ACCENT}`,
                opacity: 0.3,
              }}
            />
            <div
              className="relative shadow-xl overflow-hidden"
              style={{ maxHeight: 560 }}
            >
              <ImageWithFallback
                src={agentPhoto}
                alt={t.about.name}
                className="w-full object-cover object-top"
                style={{ maxHeight: 560 }}
              />
              {/* Subtle warm overlay at very bottom for polish */}
              <div
                className="absolute bottom-0 inset-x-0 h-24"
                style={{
                  background: `linear-gradient(to top, rgba(28,25,37,0.55), transparent)`,
                }}
              />
              {/* Name tag */}
              <div className="absolute bottom-5 left-5 right-5">
                <div
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    color: "#fff",
                    fontSize: "1.35rem",
                    fontWeight: 600,
                  }}
                >
                  {t.about.name}
                </div>
                <div
                  className="text-xs uppercase tracking-widest mt-0.5"
                  style={{ color: ACCENT }}
                >
                  {t.about.role}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <SectionLabel text={t.about.label} />
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(1.85rem,4vw,2.75rem)",
                color: DARK,
                lineHeight: 1.15,
              }}
            >
              {t.about.name}
            </h2>
            <p
              className="mt-2 mb-7 text-sm uppercase tracking-[0.15em]"
              style={{ color: ACCENT }}
            >
              {t.about.role}
            </p>

            <p
              className="mb-4 leading-[1.82]"
              style={{ color: "#5A5350", fontSize: "0.97rem" }}
            >
              {t.about.p1}
            </p>
            <p
              className="mb-10 leading-[1.82]"
              style={{ color: "#5A5350", fontSize: "0.97rem" }}
            >
              {t.about.p2}
            </p>

            {/* Stats grid */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4"
              style={{ border: `1px solid rgba(0,0,0,0.08)` }}
            >
              {(
                [
                  [t.about.s1v, t.about.s1l],
                  [t.about.s2v, t.about.s2l],
                  [t.about.s3v, t.about.s3l],
                  [t.about.s4v, t.about.s4l],
                ] as [string, string][]
              ).map(([v, l], i) => (
                <div
                  key={i}
                  className="py-5 px-3 text-center"
                  style={{
                    borderRight:
                      i < 3
                        ? "1px solid rgba(0,0,0,0.08)"
                        : "none",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Playfair Display',serif",
                      color: ACCENT,
                      fontSize: "1.6rem",
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    {v}
                  </div>
                  <div
                    className="mt-1 text-xs uppercase tracking-wider"
                    style={{ color: MUTED }}
                  >
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ SERVICES ══ */}
      <section
        id="services"
        className="py-24 lg:py-32"
        style={{ background: DARK }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div>
              <SectionLabel text={t.services.label} light />
              <h2
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: "clamp(1.85rem,4vw,2.75rem)",
                  color: "#fff",
                  lineHeight: 1.15,
                }}
              >
                {t.services.h2a}
                <br />
                <em
                  style={{ color: ACCENT, fontStyle: "italic" }}
                >
                  {t.services.h2b}
                </em>
              </h2>
            </div>
            <p
              className="max-w-xs text-sm leading-relaxed lg:text-right"
              style={{ color: "rgba(255,255,255,0.38)" }}
            >
              {t.services.foot}
            </p>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px"
            style={{ background: `rgba(196,144,110,0.12)` }}
          >
            {t.services.items.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="p-8 cursor-default transition-colors duration-300"
                style={{ background: DARK }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = `rgba(196,144,110,0.07)`)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = DARK)
                }
              >
                <div
                  className="w-11 h-11 flex items-center justify-center mb-5"
                  style={{
                    border: `1px solid rgba(196,144,110,0.35)`,
                    color: ACCENT,
                  }}
                >
                  {ICONS[s.icon]}
                </div>
                <h3
                  className="mb-3 text-white"
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: "1.07rem",
                  }}
                >
                  {s.t}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.42)" }}
                >
                  {s.d}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PORTFOLIO ══ */}
      <section
        id="portfolio"
        className="py-24 lg:py-32"
        style={{ background: LIGHT }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-16">
            <SectionLabel text={t.portfolio.label} />
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(1.85rem,4vw,2.75rem)",
                color: DARK,
                lineHeight: 1.15,
              }}
            >
              {t.portfolio.h2}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {t.portfolio.items.map((item, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.09 }}
                className="group overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-400"
                style={{ background: CARD }}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={PROP_IMGS[i]}
                    alt={item.type}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                  />
                  {/* Price badge */}
                  <div
                    className="absolute top-3 right-3 px-3 py-1 text-xs font-semibold uppercase tracking-wide"
                    style={{ background: ACCENT, color: DARK }}
                  >
                    {item.price}
                  </div>
                  {/* Sold badge */}
                  <div
                    className="absolute top-3 left-3 px-2.5 py-1 text-xs uppercase tracking-wider"
                    style={{
                      background: "rgba(28,25,37,0.82)",
                      color: "rgba(255,255,255,0.85)",
                    }}
                  >
                    {t.portfolio.sold}
                  </div>
                </div>
                <div className="p-5">
                  <div
                    className="text-xs uppercase tracking-widest mb-1"
                    style={{ color: ACCENT }}
                  >
                    {item.type}
                  </div>
                  <div
                    className="flex items-center gap-1.5 mb-3"
                    style={{
                      color: MUTED,
                      fontSize: "0.78rem",
                    }}
                  >
                    <MapPin className="w-3 h-3 shrink-0" />
                    {item.loc}
                    <span className="ml-auto">{item.area}</span>
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "#5A5350" }}
                  >
                    {item.desc}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ GALLERY ══ */}
      <section
        id="gallery"
        className="py-24 lg:py-32"
        style={{ background: CARD }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-14">
            <SectionLabel text={t.gallery.label} />
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(1.85rem,4vw,2.75rem)",
                color: DARK,
              }}
            >
              {t.gallery.h2}
            </h2>
          </div>

          {/* Mosaic grid */}
          <div
            className="grid grid-cols-3 gap-2.5"
            style={{ gridAutoRows: "200px" }}
          >
            {GALLERY.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="overflow-hidden group"
                style={{
                  gridColumn: `span ${img.cols}`,
                  gridRow: `span ${img.rows}`,
                }}
              >
                <img
                  src={img.url}
                  alt={`property ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section
        id="contact"
        className="py-24 lg:py-32"
        style={{ background: LIGHT }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1fr_1.1fr] gap-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionLabel text={t.contact.label} />
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(1.85rem,4vw,2.75rem)",
                color: DARK,
                lineHeight: 1.15,
              }}
            >
              {t.contact.h2a}
              <br />
              <em
                style={{ color: ACCENT, fontStyle: "italic" }}
              >
                {t.contact.h2b}
              </em>
            </h2>
            <p
              className="mt-5 mb-10 leading-relaxed max-w-sm"
              style={{ color: MUTED, fontSize: "0.97rem" }}
            >
              {t.contact.sub}
            </p>

            {/* Direct contacts */}
            <div className="space-y-3 mb-9">
              {[
                {
                  icon: <Phone className="w-4 h-4" />,
                  label: "Phone",
                  value: "+380 99 481 07 89",
                  href: "tel:+380994810789",
                },
                {
                  icon: <Mail className="w-4 h-4" />,
                  label: "Email",
                  value: "stetsenko.realty@gmail.com",
                  href: "mailto:stetsenko.realty@gmail.com",
                },
              ].map((row, i) => (
                <a
                  key={i}
                  href={row.href}
                  className="flex items-center gap-4 px-5 py-4 transition-all"
                  style={{
                    background: CARD,
                    border: "1px solid rgba(0,0,0,0.07)",
                  }}
                  onMouseEnter={(e) =>
                    ((
                      e.currentTarget as HTMLAnchorElement
                    ).style.borderColor = ACCENT)
                  }
                  onMouseLeave={(e) =>
                    ((
                      e.currentTarget as HTMLAnchorElement
                    ).style.borderColor = "rgba(0,0,0,0.07)")
                  }
                >
                  <div
                    className="w-9 h-9 flex items-center justify-center shrink-0"
                    style={{
                      background: `rgba(196,144,110,0.12)`,
                      color: ACCENT,
                    }}
                  >
                    {row.icon}
                  </div>
                  <div>
                    <div
                      className="text-xs uppercase tracking-widest mb-0.5"
                      style={{ color: ACCENT }}
                    >
                      {row.label}
                    </div>
                    <div
                      className="text-sm font-medium"
                      style={{ color: DARK }}
                    >
                      {row.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <p
              className="text-xs uppercase tracking-[0.18em] mb-4"
              style={{ color: MUTED }}
            >
              {t.contact.or}
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                {
                  bg: "#25D366",
                  href: "https://wa.me/380994810789",
                  icon: <MessageCircle className="w-4 h-4" />,
                  label: "WhatsApp",
                },
                {
                  bg: "#7360F2",
                  href: "viber://chat?number=+380994810789",
                  icon: <Phone className="w-4 h-4" />,
                  label: "Viber",
                },
                {
                  bg: "#26A5E4",
                  href: "https://t.me/+380994810789",
                  icon: <MessageCircle className="w-4 h-4" />,
                  label: "Telegram",
                },
              ].map((b, i) => (
                <a
                  key={i}
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-82"
                  style={{ background: b.bg, color: "#fff" }}
                >
                  {b.icon} {b.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form
              onSubmit={submit}
              className="p-8 sm:p-10 space-y-4 shadow-lg"
              style={{ background: CARD }}
            >
              {[
                {
                  ph: t.contact.namePh,
                  val: form.name,
                  key: "name",
                  type: "text",
                },
                {
                  ph: t.contact.phonePh,
                  val: form.phone,
                  key: "phone",
                  type: "tel",
                },
              ].map((f) => (
                <input
                  key={f.key}
                  type={f.type}
                  required
                  placeholder={f.ph}
                  value={f.val}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      [f.key]: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 text-sm outline-none transition-all"
                  style={{
                    border: "1px solid rgba(0,0,0,0.1)",
                    background: LIGHT,
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = ACCENT)
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor =
                      "rgba(0,0,0,0.1)")
                  }
                />
              ))}
              <textarea
                required
                rows={4}
                placeholder={t.contact.msgPh}
                value={form.msg}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    msg: e.target.value,
                  }))
                }
                className="w-full px-4 py-3 text-sm outline-none resize-none transition-all"
                style={{
                  border: "1px solid rgba(0,0,0,0.1)",
                  background: LIGHT,
                }}
                onFocus={(e) =>
                  (e.target.style.borderColor = ACCENT)
                }
                onBlur={(e) =>
                  (e.target.style.borderColor =
                    "rgba(0,0,0,0.1)")
                }
              />
              <button
                type="submit"
                disabled={sending}
                className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-semibold uppercase tracking-widest transition-opacity hover:opacity-85 disabled:opacity-60"
                style={{
                  background: sent ? "#4a7c59" : DARK,
                  color: "#fff",
                }}
              >
                {sent ? (
                  <>
                    <Check className="w-4 h-4" /> OK
                  </>
                ) : sending ? (
                  <span className="animate-pulse">
                    {lang === "uk"
                      ? "Відправляємо…"
                      : lang === "en"
                        ? "Sending…"
                        : "Отправляем…"}
                  </span>
                ) : (
                  <>
                    {t.contact.send}{" "}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
              {sent && (
                <p
                  className="text-center text-sm"
                  style={{ color: "#4a7c59" }}
                >
                  {t.contact.thanks}
                </p>
              )}
              {error && (
                <p
                  className="text-center text-sm"
                  style={{ color: "#c0392b" }}
                >
                  {lang === "uk"
                    ? "Помилка. Спробуйте ще раз або зв'яжіться напряму."
                    : lang === "en"
                      ? "Error. Please try again or contact directly."
                      : "Ошибка. Попробуйте ещё раз или свяжитесь напрямую."}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer
        className="py-10"
        style={{
          background: DARK,
          borderTop: `1px solid rgba(196,144,110,0.15)`,
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div
              className="text-base tracking-[0.22em] mb-1"
              style={{
                fontFamily: "'Playfair Display',serif",
                color: ACCENT,
              }}
            >
              STETSENKO
            </div>
            <p
              className="text-xs"
              style={{ color: "rgba(255,255,255,0.28)" }}
            >
              {t.footer.tag}
            </p>
          </div>
          <p
            className="text-xs"
            style={{ color: "rgba(255,255,255,0.22)" }}
          >
            {t.footer.copy}
          </p>
        </div>
      </footer>
    </div>
  );
}