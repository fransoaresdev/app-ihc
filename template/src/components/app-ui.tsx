import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { AlertCircle, CheckCircle2, FileText, Info, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Button({
  className,
  variant = "primary",
  size = "default",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "default" | "small";
}) {
  return (
    <button
      type={type}
      className={cn(buttonStyles(variant, size), className)}
      {...props}
    />
  );
}

export function buttonStyles(
  variant: "primary" | "secondary" | "ghost" | "danger" = "primary",
  size: "default" | "small" = "default",
) {
  return cn(
    "inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
    size === "small" && "min-h-9 rounded-lg px-3 text-xs",
    variant === "primary" && "bg-primary text-primary-foreground shadow-button hover:bg-primary-strong active:scale-[0.98]",
    variant === "secondary" && "border border-border bg-card text-foreground hover:border-primary hover:bg-accent",
    variant === "ghost" && "text-primary hover:bg-accent",
    variant === "danger" && "bg-destructive text-destructive-foreground hover:opacity-90",
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border border-border bg-card p-4 shadow-card", className)}>
      {children}
    </section>
  );
}

const badgeTones: Record<string, string> = {
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-destructive-soft text-destructive",
  info: "bg-info-soft text-info",
  neutral: "bg-muted text-muted-foreground",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "success" | "warning" | "danger" | "info" | "neutral";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold leading-none",
        badgeTones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Notice({
  title,
  children,
  tone = "info",
}: {
  title: string;
  children?: ReactNode;
  tone?: "info" | "success" | "warning" | "danger";
}) {
  const Icon = tone === "success" ? CheckCircle2 : tone === "info" ? Info : AlertCircle;
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn(
        "grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border p-4 text-sm",
        tone === "info" && "border-info/20 bg-info-soft text-info",
        tone === "success" && "border-success/20 bg-success-soft text-success",
        tone === "warning" && "border-warning/20 bg-warning-soft text-warning",
        tone === "danger" && "border-destructive/20 bg-destructive-soft text-destructive",
      )}
    >
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div className="min-w-0">
        <p className="font-extrabold">{title}</p>
        {children ? <div className="mt-1 leading-relaxed">{children}</div> : null}
      </div>
    </div>
  );
}

export function Field({
  label,
  hint,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-foreground">
      <span>{label}</span>
      <input
        className="min-h-12 w-full min-w-0 rounded-xl border border-input bg-card px-3.5 text-base font-medium text-foreground outline-none transition-colors placeholder:font-normal placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/10"
        {...props}
      />
      {hint ? <span className="text-xs font-normal text-muted-foreground">{hint}</span> : null}
    </label>
  );
}

export function TextArea({
  label,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-foreground">
      <span>{label}</span>
      <textarea
        className="min-h-28 w-full min-w-0 resize-y rounded-xl border border-input bg-card px-3.5 py-3 text-base font-medium text-foreground outline-none transition-colors placeholder:font-normal placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/10"
        {...props}
      />
    </label>
  );
}

export function FileRow({ name, detail }: { name: string; detail?: string }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl bg-muted p-3">
      <span className="grid size-10 place-items-center rounded-lg bg-card text-primary">
        <FileText className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="break-words text-sm font-bold">{name}</p>
        {detail ? <p className="mt-0.5 text-xs text-muted-foreground">{detail}</p> : null}
      </div>
    </div>
  );
}

export function LoadingState({ label = "Carregando conteúdo" }: { label?: string }) {
  return (
    <div className="grid min-h-56 place-items-center" role="status">
      <div className="text-center">
        <LoaderCircle className="mx-auto size-7 animate-spin text-primary" aria-hidden="true" />
        <p className="mt-3 text-sm font-bold">{label}</p>
        <p className="mt-1 text-xs text-muted-foreground">Só um instante…</p>
      </div>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="grid justify-items-center rounded-2xl border border-dashed border-border bg-card px-6 py-10 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-accent text-primary">{icon}</span>
      <h2 className="mt-4 text-base font-extrabold">{title}</h2>
      <p className="mt-2 max-w-72 text-sm leading-relaxed text-muted-foreground">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function SectionTitle({ title, detail, action }: { title: string; detail?: string; action?: ReactNode }) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div className="min-w-0">
        <h2 className="text-base font-extrabold tracking-tight">{title}</h2>
        {detail ? <p className="mt-1 text-xs text-muted-foreground">{detail}</p> : null}
      </div>
      {action}
    </div>
  );
}
