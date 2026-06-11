interface AvatarProps {
  name: string;
  color: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-14 w-14 text-lg' };

export function Avatar({ name, color, size = 'md' }: AvatarProps) {
  const initials = name
    .replace(/^(د|أ|م)\.\s*/, '')
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join(' ');
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${sizes[size]}`}
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
}
