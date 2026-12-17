import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button, Input, Label, PageMeta } from "../../components";
import { SITE_CONFIG } from "../../config/siteConfig";
import { useMockAuth } from "../../context/MockAuthContext";
import { useToast } from "../../context/ToastContext";

type SignInField = "email" | "password";

export default function SignInPage() {
  const navigate = useNavigate();
  const { signIn } = useMockAuth();
  const { showToast } = useToast();

  const [errors, setErrors] = useState<Partial<Record<SignInField, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const completeMockLogin = (targetEmail: string, targetName?: string) => {
    if (timerRef.current !== null) return;

    setIsSubmitting(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      signIn(targetEmail, targetName);
      showToast({
        variant: "success",
        title: "登录成功",
      });
      setIsSubmitting(false);
      navigate("/");
    }, 350);
  };

  const showFieldError = (field: SignInField, event: React.FormEvent<HTMLInputElement>) => {
    event.preventDefault();
    const input = event.currentTarget;
    const message = input.validity.valueMissing
      ? (field === "email" ? "请输入邮箱地址" : "请输入密码")
      : (field === "email" ? "请输入包含 @ 的有效邮箱" : "密码不能只包含空白字符");
    setErrors((current) => ({ ...current, [field]: message }));

    if (input.form?.querySelector("input:invalid") === input) {
      requestAnimationFrame(() => input.focus());
    }
  };

  const clearFieldError = (field: SignInField, input: HTMLInputElement) => {
    if (input.validity.valid) {
      setErrors((current) => current[field] ? { ...current, [field]: undefined } : current);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email") ?? "").trim();
    completeMockLogin(email);
  };

  return (
    <>
      <PageMeta title={`登录 | ${SITE_CONFIG.brandName}`} />
      <main className="flex min-h-svh flex-col items-center justify-center bg-canvas p-4">
        <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-theme-xl sm:p-10">
          <div className="text-center">
            <img
              src={SITE_CONFIG.logoSrc}
              alt=""
              width={56}
              height={56}
              className="mb-3 inline-block size-14 object-contain"
            />
            <h1 className="text-title-page font-semibold text-ink">
              {SITE_CONFIG.brandName}
            </h1>
          </div>

          <form method="post" onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <Label htmlFor="signin-email" required>
                邮箱
              </Label>
              <Input
                id="signin-email"
                name="email"
                type="email"
                autoComplete="username"
                spellCheck={false}
                enterKeyHint="next"
                required
                defaultValue="designer@uiux.local"
                error={Boolean(errors.email)}
                hint={errors.email}
                aria-invalid={Boolean(errors.email)}
                onInvalid={(event) => showFieldError("email", event)}
                onChange={(event) => clearFieldError("email", event.currentTarget)}
                placeholder="name@company.com"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <Label htmlFor="signin-password" required>
                密码
              </Label>
              <Input
                id="signin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                enterKeyHint="done"
                required
                pattern=".*\S.*"
                defaultValue="123456"
                error={Boolean(errors.password)}
                hint={errors.password}
                aria-invalid={Boolean(errors.password)}
                onInvalid={(event) => showFieldError("password", event)}
                onChange={(event) => clearFieldError("password", event.currentTarget)}
                placeholder="请输入密码"
                disabled={isSubmitting}
              />
            </div>

            <div className="grid pt-1">
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? "登录中..." : "登录"}
              </Button>
            </div>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-line" />
            </div>
            <div className="relative flex justify-center text-caption">
              <span className="bg-surface px-3 text-ink-muted">或</span>
            </div>
          </div>

          <div className="grid">
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() =>
                completeMockLogin("microsoft@uiux.local", "Microsoft 演示用户")
              }
            >
              <span className="inline-flex items-center justify-center gap-2">
                <img
                  src="/microsoft.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="size-4.5 shrink-0"
                />
                通过 Microsoft 登录
              </span>
            </Button>
          </div>

          <p className="mt-5 text-center text-body-sm text-ink-muted">
            还没有账号？{" "}
            <Link
              to="/signup"
              className="rounded-sm font-medium text-brand-ink underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              注册账号
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
