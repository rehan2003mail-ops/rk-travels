export default function WhatsAppButton() {
  const phone = "917982523049"; // +91 ke saath apna WhatsApp number

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-3xl shadow-2xl transition hover:scale-110"
    >
      💬
    </a>
  );
}