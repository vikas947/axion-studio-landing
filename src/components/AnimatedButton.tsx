import { type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

interface AnimatedButtonProps {
  text: string;
  icon?: ReactNode;
  className?: string;
  iconClassName?: string;
  arrowColor?: string;
}

export default function AnimatedButton({
  text,
  icon,
  className = '',
  iconClassName = 'w-7 h-7 sm:w-8 sm:h-8',
  arrowColor,
}: AnimatedButtonProps) {
  return (
    <button
      className={`group inline-flex items-center gap-2 rounded-full font-medium cursor-pointer ${className}`}
    >
      <span className="flex items-center gap-2 pl-5 sm:pl-6">
        <span className="flex flex-col overflow-hidden h-[14px] sm:h-[15px]">
          <span className="transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-1/2">
            <span>{text}</span>
            <span>{text}</span>
          </span>
        </span>
        <span
          className={`${iconClassName} rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45`}
          style={arrowColor ? { backgroundColor: arrowColor } : undefined}
        >
          {icon || <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
        </span>
      </span>
    </button>
  );
}
