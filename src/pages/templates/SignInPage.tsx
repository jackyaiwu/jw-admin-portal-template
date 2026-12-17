import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button, Input, Label, PageMeta } from "../../components";
import { SITE_CONFIG } from "../../config/siteConfig";
import { useMockAuth } from "../../context/MockAuthContext";
import { useToast } from "../../context/ToastContext";

export default function SignInPage() {
  const navigate = useNavigate();
  const { signIn } = useMockAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState("designer@uiux.local");
  const [password, setPassword] = useState("123456");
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
    setIsSubmitting(true);
    timerRef.current = window.setTimeout(() => {
      signIn(targetEmail, targetName);
      showToast({
        variant: "success",
        title: "登录成功",
      });
      setIsSubmitting(false);
      navigate("/");
    }, 350);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      showToast({
        variant: "error",
        title: "请输入有效的邮箱地址",
      });
      return;
    }
    if (!password.trim()) {
      showToast({
        variant: "error",
        title: "请输入密码",
      });
      return;
    }
    completeMockLogin(email.trim());
  };

  return (
    <>
      <PageMeta title={`登录 | ${SITE_CONFIG.brandName}`} />
      <div className="min-h-svh flex flex-col items-center justify-center p-4 bg-canvas relative">
        <div className="fixed top-4 right-4">
          <Link
            to="/"
            className="min-h-9 px-3 inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface text-caption font-medium text-ink-secondary hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition"
          >
            ← 返回总览
          </Link>
        </div>

        <div className="w-full max-w-md bg-surface rounded-2xl border border-line shadow-theme-xl p-6 sm:p-10">
          <div className="text-center">
            <div className="inline-flex w-14 h-14 rounded-2xl items-center justify-center mb-3">
              <img
                src={SITE_CONFIG.logoSrc}
                alt=""
                className="w-14 h-14 object-contain"
              />
            </div>

            <h1 className="text-title-page font-semibold text-ink">
              {SITE_CONFIG.brandName}
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
        </div>
      </div>
    </>
  );
}
