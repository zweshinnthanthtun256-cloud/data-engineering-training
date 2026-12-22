import { Link, useLocation } from 'react-router-dom';
import { Compass, Home, Map as MapIcon } from 'lucide-react';
import { BackLink } from '@/components/ui';

export function NotFoundPage() {
  const location = useLocation();
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-2 py-12 text-center sm:py-20">
      <div className="relative grid h-24 w-24 place-items-center rounded-3xl border border-brand-500/25 bg-brand-500/10">
        <Compass className="h-11 w-11 text-brand-400" aria-hidden />
        <span className="absolute -right-2 -top-2 rounded-full border border-line bg-panel px-2.5 py-1 text-[11px] font-extrabold tracking-wider text-muted shadow-sm">
          404
        </span>
      </div>
      <p className="label-eyebrow mt-7">PAGE NOT FOUND</p>
      <h1 className="mt-2 text-2xl font-extrabold leading-[1.55] tracking-tight text-body sm:text-3xl">
        ဒီစာမျက်နှာကို ရှာမတွေ့ပါ
      </h1>
      <p className="mm mt-3 max-w-md text-sm leading-[1.9] text-muted">
        သင်ရှာနေတဲ့ လမ်းကြောင်း <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-body">{location.pathname}</code>{' '}
        မရှိတော့ပါ သို့မဟုတ် လိပ်စာ မှားနေနိုင်ပါတယ်။ အောက်က ခလုတ်များနဲ့ ဆက်လက်လေ့လာနိုင်ပါတယ်။
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
        <Link to="/" className="btn-primary px-4 py-2.5">
          <Home className="h-4 w-4" aria-hidden />
          Dashboard
        </Link>
        <Link to="/roadmap" className="btn-secondary px-4 py-2.5">
          <MapIcon className="h-4 w-4" aria-hidden />
          Roadmap
        </Link>
      </div>
      <div className="mt-8">
        <BackLink to="/roadmap">Roadmap သို့ ပြန်သွားရန်</BackLink>
      </div>
    </div>
  );
}
