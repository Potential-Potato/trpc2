import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex flex-1 max-w-screen-2xl mx-auto w-full">
      <aside>
        <Image
          src="/next.svg"
          alt="Auth illustration"
          width={400}
          height={400}
        />
      </aside>
      {children}
    </main>
  );
}
