import Navbar from './Navbar';

export default function PageShell({ title, subtitle, children }) {
  return (
    <div className="max-w-5xl mx-auto p-5">
      <Navbar />
      <header className="mb-6">
        <h1 className="font-display text-2xl font-extrabold text-navy">{title}</h1>
        {subtitle && <p className="text-sm text-gray-600 mt-1 max-w-2xl">{subtitle}</p>}
      </header>
      {children}
    </div>
  );
}


