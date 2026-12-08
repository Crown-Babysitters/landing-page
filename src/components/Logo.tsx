import logo from '../assets/logo-crown.png'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#" className={`flex items-center gap-2.5 font-display text-[19px] font-semibold ${className}`}>
      <img src={logo} alt="" className="size-[38px] shrink-0 rounded-full object-contain" />
      Crown Babysitters
    </a>
  )
}
