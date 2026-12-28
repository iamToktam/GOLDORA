"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
} from "@/components/Icons";
import SantaSleighDivider from "@/components/SantaSleighDivider";

const labelClassName =
  "block text-[14px] font-medium text-champagne-dark";
const inputClassName =
  "min-h-12 w-full rounded border border-line bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted-dark focus:border-champagne-dark focus:outline-none focus:ring-1 focus:ring-champagne-dark";

function FieldLabel({ htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className={labelClassName}>
      {children}
    </label>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  autoComplete,
}) {
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <input
        id={id}
        type="text"
        required
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${inputClassName} mt-2.5`}
      />
    </div>
  );
}

function EmailField({ id, value, onChange, autoComplete = "email" }) {
  return (
    <div>
      <FieldLabel htmlFor={id}>نشانی ایمیل</FieldLabel>
      <div className="relative mt-2.5 flex items-center">
        <MailIcon className="pointer-events-none absolute start-4 h-4 w-4 text-muted-dark" />
        <input
          id={id}
          type="email"
          required
          autoComplete={autoComplete}
          inputMode="email"
          value={value}
          onChange={onChange}
          placeholder="you@example.com" dir="ltr"
          className={`${inputClassName} ps-11 pe-4`}
        />
      </div>
    </div>
  );
}

function PasswordField({
  id,
  label = "رمز عبور",
  value,
  onChange,
  placeholder,
  autoComplete,
  visible,
  onToggle,
  minLength,
}) {
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="relative mt-2.5 flex items-center">
        <LockIcon className="pointer-events-none absolute start-4 h-4 w-4 text-muted-dark" />
        <input
          id={id}
          type={visible ? "text" : "password"}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${inputClassName} ps-11 pe-12`}
        />
        <button
          type="button"
          aria-label={visible ? "پنهان کردن رمز" : "نمایش رمز"}
          aria-pressed={visible}
          onClick={onToggle}
          className="absolute end-1 inline-flex h-11 w-11 items-center justify-center text-muted-dark transition-colors hover:text-ink"
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
    </div>
  );
}

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("signin");
  const [signedInUser, setSignedInUser] = useState(null);
  const [notice, setNotice] = useState("");
  const tabRefs = useRef({ signin: null, register: null });
  const signedInPanelRef = useRef(null);
  const wasSignedInRef = useRef(false);

  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [showSignInPassword, setShowSignInPassword] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  useEffect(() => {
    if (signedInUser) {
      wasSignedInRef.current = true;
      signedInPanelRef.current?.focus({ preventScroll: true });
    } else if (wasSignedInRef.current) {
      wasSignedInRef.current = false;
      tabRefs.current.signin?.focus();
    }
  }, [signedInUser]);

  function switchTab(mode, moveFocus = false) {
    setActiveTab(mode);
    setNotice("");
    if (moveFocus) {
      window.requestAnimationFrame(() => tabRefs.current[mode]?.focus());
    }
  }

  function handleTabKeyDown(event) {
    const modes = ["signin", "register"];
    const currentIndex = modes.indexOf(activeTab);
    let nextIndex;

    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % modes.length;
    if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + modes.length) % modes.length;
    }
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = modes.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    switchTab(modes[nextIndex], true);
  }

  function handleSignIn(event) {
    event.preventDefault();
    setNotice("");
    const displayName = signInEmail.split("@")[0] || "مهمان";
    setSignedInUser({
      name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
      email: signInEmail,
      mode: "signin",
    });
  }

  function handleCreateAccount(event) {
    event.preventDefault();
    setNotice("");
    const fullName = [firstName.trim(), lastName.trim()]
      .filter(Boolean)
      .join(" ");
    setSignedInUser({
      name: fullName || "عضو",
      email: registerEmail,
      mode: "register",
    });
  }

  function handleSignOut() {
    setSignedInUser(null);
    setActiveTab("signin");
    setSignInPassword("");
    setRegisterPassword("");
    setNotice("");
  }

  function handleForgotPassword() {
    setNotice(
      "فقط آزمایشی — ایمیل بازنشانی رمز از این پیش‌نمایش ارسال نمی‌شود.",
    );
  }

  return (
    <main className="bg-ivory">
      <div className="shell py-8 sm:py-12 lg:py-16">
        <div className="mx-auto mb-6 flex max-w-5xl justify-end">
          <Link
            href="/collection"
            className="inline-flex min-h-11 items-center gap-2 text-[14px] font-medium text-muted-dark transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>بازگشت به مجموعه</span>
          </Link>
        </div>

        <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-lg border border-line bg-cream/40 lg:grid-cols-12">
          <aside className="flex flex-col gap-8 border-b border-line bg-travertine p-8 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-e lg:p-12">
            <div>
              <p className="eyebrow text-champagne-dark">پنل مشتری</p>
              <h1 className="mt-4 max-w-sm font-serif text-ink hero-title">
                آتلیه شخصی شما
              </h1>
              <p className="mt-4 max-w-md text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                لیست علاقه‌مندی‌های ذخیره‌شده را ببینید، سفارش‌های اختصاصی را پیگیری کنید و سایز انگشتر و ترجیحات زنجیر را مدیریت کنید.
              </p>
            </div>

            <figure className="relative aspect-[4/3] overflow-hidden rounded border border-line bg-cream">
              <Image
                src="/images/account-atelier.webp"
                alt="سالن آفتابی GOLDORA با طاق‌های نمایش تراورتن"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </figure>

            <ul className="space-y-3 text-sm leading-6 text-ink">
              {[
                "به‌روزرسانی ساخت آتلیه و پیک",
                "حکاکی‌های سفارشی و یادداشت‌های سایز ذخیره‌شده",
                "دعوت‌های اولویت‌دار برای بازدید خصوصی",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-champagne-dark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>

          <section className="flex flex-col justify-center bg-ivory p-8 sm:p-10 lg:col-span-7 lg:p-12">
            {signedInUser ? (
              <div
                ref={signedInPanelRef}
                tabIndex={-1}
                aria-labelledby="account-welcome-title"
                className="border border-line bg-cream/45 p-8 sm:p-10"
              >
                <div className="flex items-center gap-3 text-champagne-dark">
                  <CheckIcon className="h-5 w-5" />
                  <p className="eyebrow">
                    {signedInUser.mode === "register"
                      ? "پیش‌نمایش حساب ایجاد شد"
                      : "وارد شده · پیش‌نمایش آزمایشی"}
                  </p>
                </div>

                <h2
                  id="account-welcome-title"
                  className="mt-5 font-serif text-ink section-title"
                >
                  خوش آمدید، {signedInUser.name}.
                </h2>
                <p className="mt-3 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                  شما در حال مشاهده تجربه خصوصی مشتریان GOLDORA برای{" "}
                  <span className="text-ink">{signedInUser.email}</span>.
                </p>

                <div className="mt-8 space-y-3 border-t border-line pt-6">
                  <Link href="/collection" className="btn btn-primary w-full">
                    <span>دیدن مجموعه</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/customize" className="btn btn-secondary w-full">
                    <span>بازدید از آتلیه</span>
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="mt-6 min-h-11 text-[14px] text-muted-dark underline decoration-line underline-offset-4 transition-colors hover:text-ink"
                >
                  خروج از پیش‌نمایش
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow text-champagne-dark">دسترسی مشتری</p>

                <div
                  role="tablist"
                  aria-label="دسترسی حساب"
                  onKeyDown={handleTabKeyDown}
                  className="mt-6 grid grid-cols-2 border-b border-line"
                >
                  <button
                    ref={(node) => {
                      tabRefs.current.signin = node;
                    }}
                    id="tab-signin"
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "signin"}
                    aria-controls="panel-signin"
                    tabIndex={activeTab === "signin" ? 0 : -1}
                    onClick={() => switchTab("signin")}
                    className={`min-h-11 border-b-2 pb-4 text-center text-[14px] font-medium transition-colors ${
 activeTab === "signin"
 ? "border-ink text-ink"
 : "border-transparent text-muted-dark hover:text-ink"
 }`}
                  >
                    ورود
                  </button>
                  <button
                    ref={(node) => {
                      tabRefs.current.register = node;
                    }}
                    id="tab-register"
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "register"}
                    aria-controls="panel-register"
                    tabIndex={activeTab === "register" ? 0 : -1}
                    onClick={() => switchTab("register")}
                    className={`min-h-11 border-b-2 pb-4 text-center text-[14px] font-medium transition-colors ${
 activeTab === "register"
 ? "border-ink text-ink"
 : "border-transparent text-muted-dark hover:text-ink"
 }`}
                  >
                    ساخت حساب
                  </button>
                </div>

                <div
                  id="panel-signin"
                  role="tabpanel"
                  aria-labelledby="tab-signin"
                  hidden={activeTab !== "signin"}
                  className="mt-8"
                >
                  <div className="mb-6">
                    <h2 className="font-serif text-ink section-title">
                      خوش برگشتید
                    </h2>
                    <p className="mt-1 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                      با نشانی ایمیل و رمز عبور خود وارد شوید.
                    </p>
                  </div>

                  <form onSubmit={handleSignIn} className="space-y-5">
                    <EmailField
                      id="signin-email"
                      value={signInEmail}
                      onChange={(event) => setSignInEmail(event.target.value)}
                    />

                    <PasswordField
                      id="signin-password"
                      value={signInPassword}
                      onChange={(event) =>
                        setSignInPassword(event.target.value)
                      }
                      placeholder="رمز عبور خود را وارد کنید"
                      autoComplete="current-password"
                      visible={showSignInPassword}
                      onToggle={() =>
                        setShowSignInPassword((visible) => !visible)
                      }
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-dark">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-line accent-champagne-dark"
                        />
                        <span>مرا به خاطر بسپار</span>
                      </label>
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="min-h-11 text-[14px] text-champagne-dark underline decoration-champagne/60 underline-offset-4 transition-colors hover:text-ink"
                      >
                        رمز عبور را فراموش کرده‌اید؟
                      </button>
                    </div>

                    <button type="submit" className="btn btn-primary w-full">
                      <span>ورود</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    {notice ? (
                      <p
                        role="status"
                        className="rounded border border-line bg-cream/50 p-3 text-champagne-dark text-[15px] sm:text-base leading-[1.9]"
                      >
                        {notice}
                      </p>
                    ) : null}

                    <p className="text-center text-[14px] leading-5 text-muted-dark">
                      فقط پیش‌نمایش در مرورگر — هر ایمیلی برای کاوش وارد کنید.
                    </p>
                  </form>

                  <div className="mt-8 border-t border-line pt-6 text-center">
                    <p className="text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                      اولین بار است که به GOLDORA می‌آیید؟{" "}
                      <button
                        type="button"
                        onClick={() => switchTab("register", true)}
                        className="min-h-11 font-medium text-champagne-dark underline decoration-champagne/60 underline-offset-4 transition-colors hover:text-ink"
                      >
                        ساخت حساب کاربری
                      </button>
                    </p>
                  </div>
                </div>

                <div
                  id="panel-register"
                  role="tabpanel"
                  aria-labelledby="tab-register"
                  hidden={activeTab !== "register"}
                  className="mt-8"
                >
                  <div className="mb-6">
                    <h2 className="font-serif text-ink section-title">
                      به GOLDORA بپیوندید
                    </h2>
                    <p className="mt-1 text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                      برای پیگیری سفارش‌ها و ذخیره سایزهای خود، حساب کاربری بسازید.
                    </p>
                  </div>

                  <form onSubmit={handleCreateAccount} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <TextField
                        id="register-first"
                        label="نام"
                        value={firstName}
                        onChange={(event) => setFirstName(event.target.value)}
                        placeholder="آمارا"
                        autoComplete="given-name"
                      />
                      <TextField
                        id="register-last"
                        label="نام خانوادگی"
                        value={lastName}
                        onChange={(event) => setLastName(event.target.value)}
                        placeholder="لوران"
                        autoComplete="family-name"
                      />
                    </div>

                    <EmailField
                      id="register-email"
                      value={registerEmail}
                      onChange={(event) =>
                        setRegisterEmail(event.target.value)
                      }
                      autoComplete="email"
                    />

                    <PasswordField
                      id="register-password"
                      label="ساخت رمز عبور"
                      value={registerPassword}
                      onChange={(event) =>
                        setRegisterPassword(event.target.value)
                      }
                      placeholder="حداقل ۶ کاراکتر"
                      autoComplete="new-password"
                      visible={showRegisterPassword}
                      onToggle={() =>
                        setShowRegisterPassword((visible) => !visible)
                      }
                      minLength={6}
                    />

                    <label className="flex min-h-11 items-start gap-2 text-sm leading-6 text-muted-dark">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="mt-1 h-4 w-4 shrink-0 rounded border-line accent-champagne-dark"
                      />
                      <span>
                        دریافت <em>نامه GOLDORA</em>—کلکسیون‌های تازه، داستان‌های آتلیه و دعوت‌های خصوصی.
                      </span>
                    </label>

                    <button type="submit" className="btn btn-primary w-full">
                      <span>ساخت حساب</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <p className="text-center text-[14px] leading-5 text-muted-dark">
                      فقط پیش‌نمایش در مرورگر — هیچ اطلاعات شخصی به‌صورت خارجی ذخیره نمی‌شود.
                    </p>
                  </form>

                  <div className="mt-8 border-t border-line pt-6 text-center">
                    <p className="text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                      حساب کاربری دارید؟{" "}
                      <button
                        type="button"
                        onClick={() => switchTab("signin", true)}
                        className="min-h-11 font-medium text-champagne-dark underline decoration-champagne/60 underline-offset-4 transition-colors hover:text-ink"
                      >
                        ورود
                      </button>
                    </p>
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      </div>
      <SantaSleighDivider />
    </main>
  );
}
