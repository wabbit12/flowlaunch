export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-5 text-xs text-slate-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row lg:px-6">
        <p className="text-center sm:text-left">
          FlowLaunch is a fictional product created to demonstrate responsive frontend and
          UX/UI implementation for a developer portfolio.
        </p>
        <p className="text-center sm:text-right">
          <span className="font-medium text-slate-700">Charls Dave Recto</span> · Built with
          Next.js and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}

