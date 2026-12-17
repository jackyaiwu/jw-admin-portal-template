import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { Button, Input, Label, PageMeta } from "../../components";
import { SITE_CONFIG } from "../../config/siteConfig";
import { useMockAuth } from "../../context/MockAuthContext";
import { useToast } from "../../context/ToastContext";

type SignUpField = "email" | "password";

export default function SignUpPage() {
  const navigate = useNavigate();
  const { signIn } = useMockAuth();
  const { showToast } = useToast();
  const [errors, setErrors] = useState<Partial<Record<SignUpField, string>>>({});

  const showFieldError = (field: SignUpField, event: FormEvent<HTMLInputElement>) => {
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

  const clearFieldError = (field: SignUpField, input: HTMLInputElement) => {
    if (input.validity.valid) {
      setErrors((current) => current[field] ? { ...current, [field]: undefined } : current);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email") ?? "").trim();

    signIn(email);
    showToast({ variant: "success", title: "注册演示完成" });
    navigate("/", { replace: true });
  };

  return (
    <>
      <PageMeta title={`注册 | ${SITE_CONFIG.brandName}`} />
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
              <Label htmlFor="signup-email" required>邮箱</Label>
              <Input
                id="signup-email"
                name="email"
                type="email"
                autoComplete="username"
                spellCheck={false}
                enterKeyHint="next"
                placeholder="name@company.com"
                required
                error={Boolean(errors.email)}
                hint={errors.email}
                aria-invalid={Boolean(errors.email)}
                onInvalid={(event) => showFieldError("email", event)}
                onChange={(event) => clearFieldError("email", event.currentTarget)}
              />
            </div>
            <div>
              <Label htmlFor="signup-password" required>密码</Label>
              <Input
                id="signup-password"
                name="password"
                type="password"
                autoComplete="new-password"
                enterKeyHint="done"
                placeholder="请输入密码"
                required
                pattern=".*\S.*"
                error={Boolean(errors.password)}
                hint={errors.password}
                aria-invalid={Boolean(errors.password)}
                onInvalid={(event) => showFieldError("password", event)}
                onChange={(event) => clearFieldError("password", event.currentTarget)}
              />
            </div>
            <div className="grid pt-1">
              <Button type="submit">注册</Button>
            </div>
          </form>
          <p className="mt-5 text-center text-body-sm text-ink-muted">
            已有账号？{" "}
            <Link
              to="/signin"
              className="rounded-sm font-medium text-brand-ink underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              去登录
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
