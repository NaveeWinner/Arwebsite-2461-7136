export default function TrustBar() {
  const items = [
    "500+ AR Campaigns",
    "No App Required",
    "UPI Integration",
    "2-Year Hosting",
    "Unlimited Scans",
    "Tamil / English",
    "Print + Digital",
    "One-Time Fee",
  ];

  return (
    <div className="relative py-4 overflow-hidden" style={{ background: "#F1F5F9", borderTop: "1px solid #E2E8F0", borderBottom: "1px solid #E2E8F0" }}>
      <div className="animate-marquee gap-10">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2.5 mx-5">
            <span className="w-1 h-1 rounded-full bg-[#1E40AF]" />
            <span className="font-body text-xs font-medium text-[#64748B] tracking-wide whitespace-nowrap">{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
