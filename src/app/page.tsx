import ClientWrapper from "@/components/ClientWrapper";

export default function Home() {
  return (
    <main className="min-h-screen relative w-full flex flex-col justify-start items-center z-10">
      {/* Top Cyan Glow Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[400px] cyan-radial opacity-40 pointer-events-none -z-10 animate-pulse-slow" />
      
      <ClientWrapper />
    </main>
  );
}
