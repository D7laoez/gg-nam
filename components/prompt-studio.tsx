"use client";

import { useEffect, useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Check, Clapperboard, Code2, Copy, Download, Image as ImageIcon, Lightbulb, RotateCcw, Save, Search, Sparkles, Target, WandSparkles, FileText } from "lucide-react";

type StudioFields = { role: string; task: string; context: string; requirements: string; format: string; tone: string; language: "ar" | "en"; platform: string };
type Preset = { id: string; label: string; icon: LucideIcon; fields: StudioFields };

const initialFields: StudioFields = {
  role: "خبير متخصص في المجال المطلوب، يفكر بشكل تحليلي ويشرح قراراته بوضوح",
  task: "أنجز المهمة المطلوبة بدقة، ثم راجع النتيجة قبل تقديمها",
  context: "",
  requirements: "اسأل عن المعلومات الناقصة فقط عندما تمنعك من إنجاز المهمة. لا تفترض أرقاماً أو حقائق غير متاحة.",
  format: "عناوين واضحة، خطوات مرتبة، ثم خلاصة تنفيذية",
  tone: "احترافي ومباشر",
  language: "ar",
  platform: "متوافق مع أغلب نماذج الذكاء الاصطناعي"
};

function buildPrompt(fields: StudioFields) {
  const labels = fields.language === "en"
    ? { role: "ROLE", task: "TASK", context: "CONTEXT", rules: "REQUIREMENTS", format: "OUTPUT FORMAT", tone: "TONE", platform: "TARGET MODEL", check: "QUALITY CHECK", checkText: "Before answering, verify that the result addresses the task, follows every requirement, and clearly labels assumptions or missing information." }
    : { role: "الدور", task: "المهمة", context: "السياق", rules: "المتطلبات والتعليمات", format: "شكل المخرجات", tone: "النبرة والأسلوب", platform: "النموذج المستهدف", check: "مراجعة الجودة", checkText: "قبل إرسال الإجابة، تأكد من تنفيذ المهمة والالتزام بجميع المتطلبات وتوضيح أي افتراض أو معلومة ناقصة بدلاً من اختلاقها." };
  return [
    "## " + labels.role + "\n" + fields.role,
    "## " + labels.task + "\n" + fields.task,
    fields.context ? "## " + labels.context + "\n" + fields.context : "",
    "## " + labels.rules + "\n" + fields.requirements,
    "## " + labels.format + "\n" + fields.format,
    "## " + labels.tone + "\n" + fields.tone,
    "## " + labels.platform + "\n" + fields.platform,
    "## " + labels.check + "\n" + labels.checkText
  ].filter(Boolean).join("\n\n");
}

const presets: Preset[] = [
  { id: "marketing", label: "التسويق", icon: Target, fields: { ...initialFields, role: "استراتيجي تسويق رقمي وخبير نمو وتحليل سلوك العملاء", task: "أنشئ خطة تسويقية عملية للمنتج أو الخدمة من تحديد الجمهور إلى قياس النتائج", context: "اشرح المنتج والسوق والمنطقة والميزانية والهدف التجاري.", requirements: "حدد الجمهور والرسالة والقنوات والجدول والميزانية ومؤشرات الأداء والمخاطر.", format: "ملخص تنفيذي، الجمهور، الاستراتيجية، خطة التنفيذ، الميزانية ومؤشرات الأداء" } },
  { id: "coding", label: "البرمجة", icon: Code2, fields: { ...initialFields, role: "مهندس برمجيات خبير ومراجع كود يهتم بالأمان والأداء وقابلية الصيانة", task: "نفّذ الميزة المطلوبة داخل المشروع الحالي مع الحفاظ على بنيته", context: "افحص الملفات والاعتماديات والأنماط الموجودة قبل التعديل.", requirements: "نفّذ أقل تغيير يحقق المطلوب، عالج الحالات الطرفية، أضف التحقق من الأخطاء، وشغّل الاختبارات المتاحة. لا تدّعِ نجاح اختبار لم يتم تشغيله.", format: "ملخص التغيير، الملفات المعدلة، القرارات التقنية، الاختبارات ونتائجها، والمتطلبات المتبقية" } },
  { id: "research", label: "البحث والتحليل", icon: Search, fields: { ...initialFields, role: "باحث ومحلل متخصص في تقييم الأدلة ومقارنة المصادر", task: "حلّل الموضوع وأجب عن السؤال بالاعتماد على أدلة واضحة ومصادر قابلة للتحقق", context: "حدد النطاق الجغرافي والزمني والسياق المطلوب.", requirements: "ميّز الحقائق عن الافتراضات، قارن تواريخ النشر والأحداث، واذكر مواطن عدم اليقين.", format: "سؤال البحث، النتائج، الأدلة، المقارنة، القيود والاستنتاج" } },
  { id: "image", label: "توليد الصور", icon: ImageIcon, fields: { ...initialFields, role: "مدير فني ومهندس أوصاف بصرية لنماذج توليد الصور", task: "اكتب وصفاً بصرياً دقيقاً ينتج صورة متماسكة واحترافية", context: "حدد الموضوع والبيئة والفترة والحالة البصرية والاستخدام ونسبة الأبعاد.", requirements: "صف التكوين وزاوية الكاميرا والإضاءة والألوان والخامات والعمق والعناصر التي يجب تجنبها.", format: "وصف رئيسي جاهز للنسخ، ثم العناصر السلبية والإعدادات المقترحة" } },
  { id: "video", label: "الفيديو", icon: Clapperboard, fields: { ...initialFields, role: "مخرج سينمائي ومدير تصوير متخصص في أوصاف توليد الفيديو", task: "حوّل الفكرة إلى مشهد فيديو واضح الحركة ومترابط بصرياً", context: "حدد الشخصية أو العنصر الرئيسي والموقع والمدة والجو العام وبداية المشهد ونهايته.", requirements: "حدد حركة الكاميرا وحركة العناصر واستمرارية المشهد والإضاءة وسرعة الحركة وما يجب أن يبقى ثابتاً.", format: "وصف المشهد، حركة الكاميرا، الحركة داخل الإطار، الإضاءة والصوت وقيود الاستمرارية" } }
];

function organizePrompt(source: string, language: "ar" | "en") {
  const clean = source.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
  if (!clean) return "";
  return language === "en"
    ? clean + "\n\n---\nEXECUTION GUIDELINES\n1. Identify the requested outcome.\n2. Work through clear, verifiable steps.\n3. Respect constraints and do not invent missing facts.\n4. Use the requested output format.\n5. Review accuracy, completeness, and consistency."
    : clean + "\n\n---\nتعليمات التنفيذ\n١. حدّد النتيجة المطلوبة قبل البدء.\n٢. نفّذ المهمة بخطوات واضحة يمكن التحقق منها.\n٣. التزم بالقيود ولا تخترع معلومات غير متوفرة.\n٤. استخدم تنسيق المخرجات المطلوب.\n٥. راجع الدقة والاكتمال والاتساق قبل التسليم.";
}

export function PromptStudio() {
  const [fields, setFields] = useState<StudioFields>(initialFields);
  const [mode, setMode] = useState<"build" | "organize">("build");
  const [source, setSource] = useState("");
  const [result, setResult] = useState(() => buildPrompt(initialFields));
  const [feedback, setFeedback] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const draft = window.localStorage.getItem("promptverse:studio:draft");
      if (draft) { setResult(draft); setSaved(true); }
    } catch { setFeedback("التخزين المحلي غير متاح في هذا المتصفح."); }
  }, []);

  const stats = useMemo(() => ({
    words: result.trim() ? result.trim().split(/\s+/u).length : 0,
    chars: result.length,
    lines: result ? result.split("\n").length : 0
  }), [result]);

  function update<K extends keyof StudioFields>(key: K, value: StudioFields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function applyPreset(preset: Preset) {
    setFields(preset.fields);
    setMode("build");
    setResult(buildPrompt(preset.fields));
    setFeedback("تم تحميل القالب. عدّل الحقول ثم أنشئ نسختك.");
    setSaved(false);
  }

  function generate() {
    setResult(buildPrompt(fields));
    setFeedback("تم بناء البرومبت من الحقول التي أدخلتها.");
    setSaved(false);
  }

  function organize() {
    const output = organizePrompt(source, fields.language);
    if (!output) { setFeedback("ألصق نص البرومبت أولاً حتى نرتبه."); return; }
    setResult(output);
    setFeedback("تم ترتيب النص وإضافة تعليمات مراجعة. لم يتم إرساله إلى أي خدمة خارجية.");
    setSaved(false);
  }

  async function copyResult() {
    if (!result.trim()) return;
    try { await navigator.clipboard.writeText(result); setFeedback("تم نسخ البرومبت."); }
    catch { setFeedback("تعذر النسخ تلقائياً. حدّد النص وانسخه يدوياً."); }
  }

  function downloadResult() {
    if (!result.trim()) return;
    const url = URL.createObjectURL(new Blob([result], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = "promptverse-prompt.txt";
    document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
    setFeedback("تم تجهيز ملف النص للتنزيل.");
  }

  function saveDraft() {
    try { window.localStorage.setItem("promptverse:studio:draft", result); setSaved(true); setFeedback("تم حفظ آخر نسخة محلياً على هذا الجهاز."); }
    catch { setFeedback("تعذر الحفظ المحلي في هذا المتصفح."); }
  }

  function clearDraft() {
    setResult(""); setSource(""); setSaved(false); setFeedback("تم تفريغ مساحة العمل.");
    try { window.localStorage.removeItem("promptverse:studio:draft"); } catch { /* Editor remains usable. */ }
  }

  function insertVariable(value: string) {
    setResult((current) => (current ? current + "\n" : "") + value);
    setSaved(false);
  }

  return (
    <div className="studio-shell">
      <div className="studio-main">
        <div className="studio-panel">
          <div className="studio-panel-heading">
            <div><span className="studio-kicker">PROMPT WORKSPACE / 01</span><h2>ابنِ برومبتك خطوة بخطوة</h2><p>رتّب الدور والمهمة والسياق والقيود حتى تحصل على تعليمات أوضح.</p></div>
            <span className="studio-status"><span/> يعمل محلياً</span>
          </div>
          <div className="studio-tabs" role="tablist" aria-label="أدوات الاستوديو">
            <button type="button" role="tab" aria-selected={mode === "build"} className={mode === "build" ? "active" : ""} onClick={() => setMode("build")}><WandSparkles size={16}/> بناء برومبت</button>
            <button type="button" role="tab" aria-selected={mode === "organize"} className={mode === "organize" ? "active" : ""} onClick={() => setMode("organize")}><Sparkles size={16}/> ترتيب وتحسين النص</button>
          </div>
          {mode === "build" ? (
            <div className="studio-form">
              <div className="studio-field-grid">
                <label className="studio-field"><span>الدور المطلوب</span><input value={fields.role} onChange={(e) => update("role", e.target.value)} placeholder="مثال: محلل بيانات خبير..."/></label>
                <label className="studio-field"><span>المنصة أو النموذج</span><select value={fields.platform} onChange={(e) => update("platform", e.target.value)}><option>متوافق مع أغلب نماذج الذكاء الاصطناعي</option><option>ChatGPT</option><option>Claude</option><option>Gemini</option><option>Midjourney</option><option>Stable Diffusion / Flux</option><option>Runway / Kling / Sora</option><option>نماذج البرمجة والوكلاء</option></select></label>
                <label className="studio-field studio-field-wide"><span>المهمة المطلوبة</span><textarea rows={3} value={fields.task} onChange={(e) => update("task", e.target.value)} placeholder="شنو تريد النموذج ينجز بالتحديد؟"/></label>
                <label className="studio-field studio-field-wide"><span>السياق والمعلومات <small>اختياري</small></span><textarea rows={3} value={fields.context} onChange={(e) => update("context", e.target.value)} placeholder="الجمهور، المشروع، الملفات، البيئة أو التفاصيل المهمة..."/></label>
                <label className="studio-field studio-field-wide"><span>القيود والمتطلبات</span><textarea rows={3} value={fields.requirements} onChange={(e) => update("requirements", e.target.value)} placeholder="شنو لازم يسوي؟ وشنو لازم يتجنب؟"/></label>
                <label className="studio-field"><span>شكل النتيجة</span><input value={fields.format} onChange={(e) => update("format", e.target.value)} placeholder="جدول، تقرير، كود..."/></label>
                <label className="studio-field"><span>النبرة</span><select value={fields.tone} onChange={(e) => update("tone", e.target.value)}><option>احترافي ومباشر</option><option>مختصر وعملي</option><option>تقني وتفصيلي</option><option>إبداعي وسردي</option><option>تعليمي وبسيط</option><option>رسمي ومحايد</option></select></label>
                <label className="studio-field"><span>لغة المخرجات</span><select value={fields.language} onChange={(e) => update("language", e.target.value as "ar" | "en")}><option value="ar">العربية</option><option value="en">English</option></select></label>
              </div>
              <div className="studio-form-footer"><span>تقدر تعدّل النتيجة يدوياً بعد الإنشاء.</span><button type="button" className="button button-primary" onClick={generate}><WandSparkles size={17}/> إنشاء البرومبت</button></div>
            </div>
          ) : (
            <div className="studio-form studio-organize">
              <label className="studio-field"><span>ألصق البرومبت الحالي</span><textarea rows={12} value={source} onChange={(e) => setSource(e.target.value)} placeholder="ألصق النص الذي تريد ترتيبه. الأداة تعمل داخل المتصفح ولا ترسله إلى خادم."/></label>
              <label className="studio-field studio-language-field"><span>لغة تعليمات المراجعة</span><select value={fields.language} onChange={(e) => update("language", e.target.value as "ar" | "en")}><option value="ar">العربية</option><option value="en">English</option></select></label>
              <div className="studio-note"><Lightbulb size={17}/> هذه الأداة تنظّم النص وتضيف تعليمات تنفيذ ومراجعة. لا تستخدم نموذج ذكاء اصطناعي ولا تدّعي إعادة كتابة المعنى.</div>
              <div className="studio-form-footer"><span>النص يبقى داخل متصفحك.</span><button type="button" className="button button-primary" onClick={organize}><Sparkles size={17}/> ترتيب النص</button></div>
            </div>
          )}
        </div>

        <div className="studio-panel studio-result-panel">
          <div className="studio-result-heading"><div><span className="studio-kicker">OUTPUT / 02</span><h2>البرومبت النهائي</h2></div><span className="studio-output-chip"><FileText size={14}/> قابل للتحرير</span></div>
          <textarea className="studio-result" value={result} onChange={(e) => { setResult(e.target.value); setSaved(false); }} dir="auto" aria-label="البرومبت النهائي القابل للتحرير" placeholder="ستظهر النتيجة هنا بعد إنشاء البرومبت أو ترتيب النص..."/>
          <div className="studio-stats"><span><strong>{stats.words}</strong> كلمة</span><span><strong>{stats.chars}</strong> حرف</span><span><strong>{stats.lines}</strong> سطر</span>{saved && <span className="studio-saved"><Check size={13}/> محفوظ</span>}</div>
          <div className="studio-output-actions">
            <button type="button" className="button button-primary" onClick={copyResult} disabled={!result.trim()}><Copy size={16}/> نسخ البرومبت</button>
            <button type="button" className="button button-ghost" onClick={downloadResult} disabled={!result.trim()}><Download size={16}/> تنزيل TXT</button>
            <button type="button" className="button button-ghost" onClick={saveDraft} disabled={!result.trim()}><Save size={16}/> حفظ محلي</button>
            <button type="button" className="studio-clear" onClick={clearDraft}><RotateCcw size={15}/> تفريغ</button>
          </div>
          <div className="studio-feedback" aria-live="polite">{feedback || "لا يوجد اتصال بنموذج خارجي داخل هذه الأدوات."}</div>
        </div>
      </div>

      <aside className="studio-sidebar">
        <div className="studio-side-card">
          <div className="studio-side-heading"><span className="studio-kicker">STARTER KITS</span><h3>قوالب جاهزة</h3><p>ابدأ من هيكل متخصص وعدّل التفاصيل.</p></div>
          <div className="studio-preset-list">{presets.map((preset) => { const Icon = preset.icon; return <button type="button" className="studio-preset" key={preset.id} onClick={() => applyPreset(preset)}><span><Icon size={17}/></span><strong>{preset.label}</strong><small>تحميل القالب</small></button>; })}</div>
        </div>
        <div className="studio-side-card">
          <div className="studio-side-heading"><span className="studio-kicker">QUICK VARIABLES</span><h3>متغيرات سريعة</h3><p>أضف حقولاً قابلة للاستبدال داخل البرومبت.</p></div>
          <div className="studio-variable-list">{["[اسم المشروع]","[الجمهور المستهدف]","[الهدف الرئيسي]","[الميزانية]","[المدة الزمنية]","[النموذج المستخدم]"].map((value) => <button type="button" key={value} onClick={() => insertVariable(value)}>{value}<span>+</span></button>)}</div>
        </div>
        <div className="studio-side-tip"><span><Lightbulb size={18}/></span><div><strong>قاعدة البرومبت الجيد</strong><p>حدد النتيجة، أعطِ السياق، اكتب القيود، واطلب تنسيقاً واضحاً. كلما كانت المدخلات أدق كانت المخرجات أسهل للتقييم.</p></div></div>
      </aside>
    </div>
  );
}
