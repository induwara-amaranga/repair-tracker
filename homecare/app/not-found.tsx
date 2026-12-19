import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <p className="text-sm font-semibold text-brand-700">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">Page not found</h1>
        <p className="mt-1 text-slate-500">That page doesn&apos;t exist or was moved.</p>
        <ButtonLink href="/dashboard" className="mt-6">Back to dashboard</ButtonLink>
      </div>
    </div>
  );
}
