import * as React from 'react';
import { cn } from '../../lib/utils';

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: 'default' | 'elevated' | 'glass' | 'glow' | 'outline';
  }
>(({ className, variant = 'default', ...props }, ref) => {
  const variants = {
    default: 'bg-[#111113] border-white/10',
    elevated: 'bg-[#141416] border-white/10 hover:border-red-500/40',
    glass: 'glass-card',
    glow: 'bg-[#111113] border-red-500/30 hover:border-red-500/50',
    outline: 'bg-transparent border-white/10 hover:border-white/25',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'rounded-md border backdrop-blur-sm transition-all duration-300',
        variants[variant],
        className
      )}
      {...props}
    />
  );
});
Card.displayName = 'Card';

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-2 p-6 pb-4', className)}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-xl font-bold tracking-tight text-white', className)}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-muted-foreground leading-relaxed', className)}
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
));
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center p-6 pt-0', className)}
    {...props}
  />
));
CardFooter.displayName = 'CardFooter';

// Premium Card with animated border
const CardPremium = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    glowColor?: 'cyan' | 'purple' | 'gold';
  }
>(({ className, glowColor = 'cyan', children, ...props }, ref) => {
  const glowColors = {
    cyan: 'from-red-500/30 via-rose-500/20 to-transparent',
    purple: 'from-orange-500/30 via-pink-500/20 to-transparent',
    gold: 'from-amber-500/30 via-orange-500/20 to-transparent',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'rounded-sm border border-white/10 bg-[#111113] transition-colors duration-200 hover:border-red-500/40 overflow-hidden',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
CardPremium.displayName = 'CardPremium';

// Stats Card
const CardStats = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    icon?: React.ComponentType<{ className?: string }>;
    label: string;
    value: string | number;
    trend?: string;
    trendUp?: boolean;
  }
>(
  (
    { className, icon: Icon, label, value, trend, trendUp = true, ...props },
    ref
  ) => (
    <Card ref={ref} variant="elevated" className={cn('', className)} {...props}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {label}
            </p>
            <p className="text-3xl font-bold text-white">{value}</p>
            {trend && (
              <p
                className={cn(
                  'text-xs font-medium flex items-center gap-1',
                  trendUp ? 'text-emerald-400' : 'text-red-400'
                )}
              >
                {trendUp ? '↑' : '↓'} {trend}
              </p>
            )}
          </div>
          {Icon && (
            <div className="p-3 rounded-sm bg-red-500/10 border border-red-500/20">
              <Icon className="h-5 w-5 text-red-500" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
);
CardStats.displayName = 'CardStats';

export {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPremium,
  CardStats,
  CardTitle,
};
