"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import "./hero.css";

/* The six topics shown in the hero phone. Answers mirror lib/saathi-demo.ts */
const QA = [
  { k: "TB", q: "Mujhe do hafton se khansi hai. Kya karun?", a: "Do hafte se zyada khansi ho to TB test karwana zaroori hai. Sirf khansi se diagnosis nahi hota. TB ka ilaaj mumkin hai aur aksar sarkari markaz mein muft hota hai." },
  { k: "HIV", q: "Kya HIV kisi ke saath khana khane se hota hai?", a: "Nahi. HIV saath khana khane, haath milane ya galay milne se nahi phailta. Test confidential hota hai." },
  { k: "Periods", q: "Mujhe apni menstrual health ke bare mein baat karne mein sharm aati hai.", a: "Is mein sharm ki koi baat nahi. Yeh aam sehat ka topic hai. Aap yahan aaram se poochein." },
  { k: "Find care", q: "Mere ilaqay mein HIV testing kahan hoti hai?", a: "Verified directory par kaam chal raha hai. Filhal qareebi sarkari hospital ya LHW se poochein." },
  { k: "Talk to a person", q: "Mujhe kisi real person se baat karni hai.", a: "Navigator support pilot ke liye tayyar ho raha hai. Tab tak apne LHW se raabta karein." },
  { k: "Privacy", q: "Kya meri baatein private rahengi?", a: "Ji haan. Yeh demo naam nahi poochta aur hum health data kabhi nahi bechte." },
];
const GREET = "Assalam o Alaikum! Main Saathi hoon. Neeche koi topic chunein.";
type Msg = { who: "b" | "u"; text: string; typing?: boolean };

export default function Hero() {
  const t = useTranslations("hero");
  const router = useRouter();
  const [msgs, setMsgs] = useState<Msg[]>([{ who: "b", text: GREET }]);
  const [typed, setTyped] = useState("");
  const [demo, setDemo] = useState(true);
  const [pressed, setPressed] = useState<number | null>(null);
  const [hit, setHit] = useState(false);
  const timers = useRef<number[]>([]);
  const demoRef = useRef(true);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  const later = (f: () => void, ms: number) => { timers.current.push(window.setTimeout(() => { if (demoRef.current) f(); }, ms)); };
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [msgs]);

  /* auto-playing demo: types a question, sends it, shows the reply, repeats */
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { demoRef.current = false; setDemo(false); return; }
    let k = 0, visible = false;
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; });
    if (box.current) io.observe(box.current);
    const play = () => {
      if (!visible) { later(play, 800); return; }
      const idx = [0, 1, 2, 3][k++ % 4]; const x = QA[idx];
      setPressed(idx); setMsgs([{ who: "b", text: GREET }]); setTyped("");
      let i = 0;
      const typeIt = () => {
        setTyped(x.q.slice(0, ++i));
        if (i < x.q.length) later(typeIt, 45);
        else later(() => {
          setHit(true); later(() => setHit(false), 150); setTyped("");
          setMsgs([{ who: "b", text: GREET }, { who: "u", text: x.q }, { who: "b", text: "", typing: true }]);
          later(() => { setMsgs([{ who: "b", text: GREET }, { who: "u", text: x.q }, { who: "b", text: x.a }]); later(play, 3800); }, 1100);
        }, 350);
      };
      later(typeIt, 500);
    };
    later(play, 900);
    return () => { clear(); io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopDemo = () => { demoRef.current = false; clear(); setDemo(false); setTyped(""); };
  const pick = (i: number) => {
    if (demo) stopDemo();
    const x = QA[i]; setPressed(i);
    setMsgs([{ who: "b", text: GREET }, { who: "u", text: x.q }, { who: "b", text: "", typing: true }]);
    window.setTimeout(() => setMsgs([{ who: "b", text: GREET }, { who: "u", text: x.q }, { who: "b", text: x.a }]), 900);
  };

  /* soft network animation behind the hero */
  useEffect(() => {
    const cv = canvas.current; if (!cv) return;
    const cx = cv.getContext("2d"); if (!cx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, run = false, raf = 0;
    let pts: { x: number; y: number; vx: number; vy: number }[] = [];
    const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.round(Math.min(70, (W * H) / 16000)); pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 })); };
    const draw = () => { cx.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) { const p = pts[i];
        for (let j = i + 1; j < pts.length; j++) { const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 130) { cx.strokeStyle = `rgba(255,255,255,${(1 - d / 130) * .22})`; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); } }
        cx.fillStyle = "rgba(255,255,255,.45)"; cx.beginPath(); cx.arc(p.x, p.y, 2, 0, 7); cx.fill(); } };
    const tick = () => { if (!run) return; for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; } draw(); raf = requestAnimationFrame(tick); };
    size(); draw();
    const ro = new ResizeObserver(() => { size(); draw(); }); ro.observe(cv);
    const io = new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !run && !reduce) { run = true; tick(); } else if (!v) { run = false; cancelAnimationFrame(raf); } });
    io.observe(cv);
    return () => { run = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <section className="hero hb" id="top" aria-labelledby="hero-title">
      <canvas id="net" ref={canvas} aria-hidden="true" />
      <div className="w">
        <div>
          <p className="pre">{t("pre")}</p>
          <h1 id="hero-title">
            <span className="l1">{t("l1")} <span className="bot" aria-hidden="true"><span className="ant" /><span className="ear" /><span className="ear r" /><span className="hd" /><span className="vs"><i /><i /></span></span></span>{" "}
            <span className="l2">{t("l2")}</span>{" "}
            <span className="box">{t("box")}</span>{" "}<br />
            <span className="box2">{t("box2")}</span>
          </h1>
          <p className="sub">{t("sub")}</p>
          <div className="btns">
            <Link className="btn wt" href="/saathi">{t("talk")}</Link>
            <a className="btn o" href="#how">{t("how")}</a>
          </div>
        </div>

        <div className="duo">
          <figure className="arch" style={{ margin: 0 }}>
            <span className="archbg" aria-hidden="true" />
            <Image src="/media/doctor-1.png" alt="A doctor reading health information on her phone" width={340} height={445} priority sizes="(max-width: 900px) 70vw, 340px" />
            <span className="cap"><span className="live" />{t("cap")}</span>
          </figure>
          <div className="ph3">
            <div className="isl" aria-hidden="true" />
            <div className="scr3">
              <div className="hd3">
                <span className="mini-bot" aria-hidden="true"><span className="hd" /><span className="vs"><i /><i /></span></span>
                <div><b>Saathi</b><small>{t("online")}</small></div>
                <span className="demo-tag"><span className="live" />{demo ? t("live") : t("yourTurn")}</span>
              </div>
              <div className="msgs2" ref={box} aria-live="polite">
                {msgs.map((m, i) => (
                  <div key={i} className={`m ${m.who}`}>
                    {m.typing ? <span className="typing" aria-label="Saathi is typing"><i /><i /><i /></span> : m.text}
                  </div>
                ))}
              </div>
              <button type="button" className="inp3" aria-label={t("openChat")} onClick={() => router.push("/saathi")}>
                <span id="dtype" className={typed ? "on" : ""}>{typed || (demo ? t("type") : t("tap"))}</span>
                <b className={hit ? "hit" : ""}>{t("send")}</b>
              </button>
              <div className="cloud" role="group" aria-label={t("askAbout")}>
                {QA.map((x, i) => <button key={x.k} type="button" aria-pressed={pressed === i} onClick={() => pick(i)}>{x.k}</button>)}
              </div>
              <div className="home" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
