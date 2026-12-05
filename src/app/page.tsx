const features = [
  "قاعدة بيانات للأقسام والعملاء",
  "سجل طلبات الشحن والمدفوعات",
  "دفتر حركات رصيد قابل للتدقيق",
];

export default function Home() {
  return (
    <main style={{ maxWidth: 760, margin: "10vh auto", padding: 32 }}>
      <section style={{ background: "white", borderRadius: 24, padding: 32, boxShadow: "0 12px 40px #20233812" }}>
        <p style={{ color: "#168d83", fontWeight: 700 }}>FASTCLICK · قيد الإنشاء</p>
        <h1 style={{ fontSize: "2.25rem", marginBottom: 8 }}>خدماتك ورصيدك في مكان واحد</h1>
        <p style={{ color: "#667085", lineHeight: 1.9 }}>
          بدأنا بالأساس: تصميم قاعدة بيانات يربط العملاء بالأقسام ويتتبع طلبات الشحن والمدفوعات بأمان.
          الدفع والشحن الفعليان غير مفعّلين بعد.
        </p>
        <ul style={{ lineHeight: 2.2, paddingInlineStart: 24 }}>
          {features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </section>
    </main>
  );
}
