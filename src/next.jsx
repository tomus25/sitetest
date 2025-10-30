"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Paintbrush, Armchair, Ruler, Upload, Wand2, Phone, Send, Check, Sparkles, LayoutTemplate } from "lucide-react";

// NOTE: This file is a single React component you can drop into a Next.js 13+ app directory as app/page.tsx
// Styling uses Tailwind. For best results, enable Tailwind in your project.
// shadcn/ui is optional — here we use plain divs styled with Tailwind for portability.

export default function RoomDesignerLanding() {
  const [form, setForm] = useState({
    name: "Архитектор Анна",
    phone: "79897291190",
    roomArea: 18,
    style: "Скандинавский минимализм",
    wallpaper: "Графитовый (матовый)",
    furniture: ["Диван", "Шкаф", "Рабочий стол", "Тумба ТВ"],
    palette: "Графит, молочный, теплое дерево",
    notes: "Будем рады сделать для вас уют",
    photos: [] as File[],
  });

  const [previewOpen, setPreviewOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const furnitureText = useMemo(() => form.furniture.join(", "), [form.furniture]);

  function updateField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files ? Array.from(e.target.files) : [];
    updateField("photos", files);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    // Imitируем генерацию проекта (в реальном проекте — API вызов к ИИ/бэкенду)
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
    setPreviewOpen(true);
  }

  return (
    <main className="min-h-dvh bg-neutral-950 text-neutral-100">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/70 bg-neutral-950/70 border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-neutral-800 grid place-items-center shadow-inner">
              <Sparkles className="size-5" />
            </div>
            <span className="font-semibold tracking-tight text-neutral-100">DesignRoom.AI</span>
            <span className="ml-3 text-xs text-neutral-400 hidden sm:inline">Генерация дизайна комнаты</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="#generator" className="hover:text-white text-neutral-300">Генератор</a>
            <a href="#steps" className="hover:text-white text-neutral-300">Этапы</a>
            <a href="#contact" className="hover:text-white text-neutral-300">Контакты</a>
            <a href="tel:+7${""}${"989"}${"729"}${"1190"}" className="inline-flex items-center gap-2 rounded-xl border border-neutral-800 px-3 py-1.5 hover:bg-neutral-900">
              <Phone className="size-4" /> <span>+7 (989) 729‑11‑90</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_50%_-20%,rgba(120,120,120,0.15),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
                Дизайн комнаты с генерацией: <span className="text-neutral-300">расстановка мебели, цвет обоев</span> — готовый проект под ключ
              </h1>
              <p className="mt-5 text-neutral-300">
                Стильный сайт в графитовом оттенке. Архитектор: <b>Анна</b>. Мы бережно подберём палитру, мебель и свет, чтобы получился уют.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#generator" className="rounded-2xl bg-white/10 hover:bg-white/15 border border-neutral-700 px-5 py-2.5">
                  Начать генерацию
                </a>
                <a href="#portfolio" className="rounded-2xl border border-neutral-700 hover:bg-neutral-900 px-5 py-2.5">
                  Портфолио
                </a>
              </div>
              <div className="mt-6 text-sm text-neutral-400">Будем рады сделать для вас уют ✨</div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
              <div className="aspect-[4/3] rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-950 shadow-2xl p-6">
                <div className="grid grid-cols-3 gap-4 h-full">
                  <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800 flex items-center justify-center">
                    <Armchair className="size-8" />
                  </div>
                  <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800 flex items-center justify-center">
                    <Paintbrush className="size-8" />
                  </div>
                  <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800 flex items-center justify-center">
                    <Ruler className="size-8" />
                  </div>
                  <div className="col-span-3 rounded-2xl bg-neutral-900/60 border border-neutral-800 p-4">
                    <div className="text-sm text-neutral-300">Превью будущего проекта</div>
                    <div className="mt-2 h-28 rounded-xl bg-neutral-950/60 border border-neutral-800 grid place-items-center text-neutral-500">
                      <Wand2 className="size-6" />
                      <span className="text-xs mt-2">ИИ‑эскиз появится после генерации</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section id="steps" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-xl sm:text-2xl font-semibold">Как это работает</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-5">
          {[
            {
              icon: <Upload className="size-5" />, title: "Загрузка исходных данных",
              text: "Фото комнаты/план, размеры, предпочтения по стилю и бюджету."
            },
            {
              icon: <Wand2 className="size-5" />, title: "Генерация вариантов",
              text: "ИИ предлагает расстановку мебели, палитру обоев/краски, световые сценарии."
            },
            {
              icon: <LayoutTemplate className="size-5" />, title: "Готовый проект",
              text: "Чертеж с размерами, спецификация материалов и 3D‑визуализация."
            },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-5">
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-xl bg-neutral-800 grid place-items-center">{s.icon}</div>
                <div className="font-medium">{s.title}</div>
              </div>
              <p className="mt-3 text-neutral-300 text-sm">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Generator */}
      <section id="generator" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-6">
            <h3 className="text-lg font-semibold">Параметры комнаты</h3>
            <form onSubmit={handleSubmit} className="mt-5 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block text-sm">
                  <span className="text-neutral-300">Имя</span>
                  <input value={form.name} onChange={(e) => updateField("name", e.target.value)} className="mt-1 w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3 py-2 outline-none focus:border-neutral-600" />
                </label>
                <label className="block text-sm">
                  <span className="text-neutral-300">Телефон</span>
                  <input value={form.phone} onChange={(e) => updateField("phone", e.target.value)} className="mt-1 w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3 py-2 outline-none focus:border-neutral-600" />
                </label>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <label className="block text-sm">
                  <span className="text-neutral-300">Площадь, м²</span>
                  <input type="number" min={6} max={100} value={form.roomArea}
                    onChange={(e) => updateField("roomArea", Number(e.target.value))}
                    className="mt-1 w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3 py-2 outline-none focus:border-neutral-600" />
                </label>
                <label className="block text-sm sm:col-span-2">
                  <span className="text-neutral-300">Стиль</span>
                  <input value={form.style} onChange={(e) => updateField("style", e.target.value)} className="mt-1 w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3 py-2 outline-none focus:border-neutral-600" />
                </label>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block text-sm">
                  <span className="text-neutral-300">Отделка/обои</span>
                  <input value={form.wallpaper} onChange={(e) => updateField("wallpaper", e.target.value)} className="mt-1 w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3 py-2 outline-none focus:border-neutral-600" />
                </label>
                <label className="block text-sm">
                  <span className="text-neutral-300">Палитра</span>
                  <input value={form.palette} onChange={(e) => updateField("palette", e.target.value)} className="mt-1 w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3 py-2 outline-none focus:border-neutral-600" />
                </label>
              </div>

              <label className="block text-sm">
                <span className="text-neutral-300">Мебель (через запятую)</span>
                <input value={furnitureText}
                  onChange={(e) => updateField("furniture", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
                  className="mt-1 w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3 py-2 outline-none focus:border-neutral-600" />
              </label>

              <label className="block text-sm">
                <span className="text-neutral-300">Фото/план комнаты</span>
                <input onChange={handleFile} type="file" accept="image/*" multiple
                  className="mt-1 w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3 py-2" />
              </label>

              <label className="block text-sm">
                <span className="text-neutral-300">Комментарий</span>
                <textarea value={form.notes} onChange={(e) => updateField("notes", e.target.value)} rows={4}
                  className="mt-1 w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3 py-2 outline-none focus:border-neutral-600" />
              </label>

              <div className="flex items-center gap-3">
                <button disabled={submitting} className="inline-flex items-center gap-2 rounded-2xl bg-white text-neutral-900 hover:bg-neutral-100 px-5 py-2.5 font-medium">
                  {submitting ? (
                    <>
                      <Sparkles className="size-4 animate-pulse" /> Генерация...
                    </>
                  ) : (
                    <>
                      <Wand2 className="size-4" /> Сгенерировать проект
                    </>
                  )}
                </button>
                <button type="button" onClick={() => setPreviewOpen((v) => !v)} className="rounded-2xl border border-neutral-700 hover:bg-neutral-900 px-5 py-2.5">
                  Превью
                </button>
              </div>
              {submitted && (
                <div className="text-xs text-green-400 flex items-center gap-2"><Check className="size-4"/> Заявка отправлена. Мы свяжемся с вами в ближайшее время.</div>
              )}
            </form>
          </div>

          {/* Preview / Result */}
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Проект комнаты</h3>
              <div className="text-sm text-neutral-400">демо‑превью</div>
            </div>

            <div className="mt-5 space-y-5">
              <div className="aspect-[16/10] rounded-2xl border border-neutral-800 bg-neutral-950 grid place-items-center">
                {previewOpen ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 text-center">
                    <div className="text-sm text-neutral-300">3D‑визуализация (заглушка)</div>
                    <div className="mt-3 text-xs text-neutral-400">
                      Стиль: {form.style}. Отделка: {form.wallpaper}. Палитра: {form.palette}.
                    </div>
                  </motion.div>
                ) : (
                  <div className="text-neutral-500 text-sm">Нажмите «Превью» или «Сгенерировать проект»</div>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-neutral-800 p-4">
                  <div className="text-sm font-medium">Планировка и мебель</div>
                  <p className="mt-2 text-xs text-neutral-300">Площадь: {form.roomArea} м²</p>
                  <p className="text-xs text-neutral-300">Мебель: {furnitureText || "—"}</p>
                </div>
                <div className="rounded-2xl border border-neutral-800 p-4">
                  <div className="text-sm font-medium">Материалы и цвет</div>
                  <p className="mt-2 text-xs text-neutral-300">Обои/отделка: {form.wallpaper}</p>
                  <p className="text-xs text-neutral-300">Палитра: {form.palette}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-800 p-4">
                <div className="text-sm font-medium">Спецификация (демо)</div>
                <ul className="mt-2 text-xs text-neutral-300 list-disc pl-5 space-y-1">
                  <li>Обои: графитовые, матовые — 6 рулонов</li>
                  <li>Плинтус МДФ графит — 18 м</li>
                  <li>Диван двухместный — 1 шт</li>
                  <li>Освещение: трековые светильники — 4 шт</li>
                </ul>
              </div>

              <div className="flex gap-3">
                <button className="inline-flex items-center gap-2 rounded-2xl bg-white text-neutral-900 hover:bg-neutral-100 px-5 py-2.5 font-medium">
                  <Send className="size-4"/> Отправить на почту PDF
                </button>
                <button className="rounded-2xl border border-neutral-700 hover:bg-neutral-900 px-5 py-2.5">
                  Скачать смету
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-xl sm:text-2xl font-semibold">Портфолио</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-neutral-800 overflow-hidden">
              <div className="aspect-[4/3] bg-neutral-900 grid place-items-center text-neutral-500">Изображение {i + 1}</div>
              <div className="p-4 text-sm text-neutral-300">Современная гостиная, графит + дерево</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <footer id="contact" className="border-t border-neutral-800 bg-neutral-950/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <div className="text-lg font-semibold">Связаться</div>
            <p className="mt-2 text-neutral-300 text-sm">Архитектор Анна</p>
            <a href="tel:+7${""}${"989"}${"729"}${"1190"}" className="mt-1 inline-flex items-center gap-2 text-neutral-200">
              <Phone className="size-4"/> +7 (989) 729‑11‑90
            </a>
          </div>
          <div>
            <div className="text-lg font-semibold">О проекте</div>
            <p className="mt-2 text-neutral-300 text-sm">Сайт для генерации дизайна комнаты: расстановка мебели, цвет обоев и готовый проект с чертежами и сметой.</p>
          </div>
          <div>
            <div className="text-lg font-semibold">Заявка</div>
            <form onSubmit={(e)=>{e.preventDefault(); setSubmitted(true);}} className="mt-3 space-y-3">
              <input placeholder="Ваше имя" className="w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3 py-2 outline-none focus:border-neutral-600" />
              <input placeholder="Телефон" defaultValue="+7 (989) 729‑11‑90" className="w-full rounded-xl bg-neutral-950 border border-neutral-800 px-3 py-2 outline-none focus:border-neutral-600" />
              <button className="w-full rounded-2xl bg-white text-neutral-900 hover:bg-neutral-100 px-5 py-2.5 font-medium flex items-center justify-center gap-2">
                <Send className="size-4"/> Отправить заявку
              </button>
              {submitted && <div className="text-xs text-green-400 flex items-center gap-2"><Check className="size-4"/> Спасибо! Мы перезвоним.</div>}
            </form>
          </div>
        </div>
        <div className="text-center text-xs text-neutral-500 pb-8">© {new Date().getFullYear()} DesignRoom.AI — стильная графитовая палитра</div>
      </footer>
    </main>
  );
}
