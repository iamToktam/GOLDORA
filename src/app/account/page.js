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

const labelClassName =
  "block text-[0.65rem] font-medium uppercase tracking-[0.18em] text-champagne-dark";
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
      <FieldLabel htmlFor={id}>Email address</FieldLabel>
      <div className="relative mt-2.5 flex items-center">
        <MailIcon className="pointer-events-none absolute left-4 h-4 w-4 text-muted-dark" />
        <input
          id={id}
          type="email"
          required
          autoComplete={autoComplete}
          inputMode="email"
          value={value}
          onChange={onChange}
          placeholder="you@example.com"
          className={`${inputClassName} pl-11 pr-4`}
        />
      </div>
    </div>
  );
}

function PasswordField({
  id,
  label = "Password",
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
        <LockIcon className="pointer-events-none absolute left-4 h-4 w-4 text-muted-dark" />
        <input
          id={id}
          type={visible ? "text" : "password"}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${inputClassName} pl-11 pr-12`}
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={onToggle}
          className="absolute right-1 inline-flex h-11 w-11 items-center justify-center text-muted-dark transition-colors hover:text-ink"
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
    const displayName = signInEmail.split("@")[0] || "Guest";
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
      name: fullName || "Member",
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
      "Demo only — no password reset email is sent from this preview.",
    );
  }

  return (
    <main className="bg-ivory">
      <div className="shell py-8 sm:py-12 lg:py-16">
        <div className="mx-auto mb-6 flex max-w-5xl justify-end">
          <Link
            href="/collection"
            className="inline-flex min-h-11 items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-muted-dark transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Collection</span>
          </Link>
        </div>

        <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-lg border border-line bg-cream/40 lg:grid-cols-12">
          <aside className="flex flex-col gap-8 border-b border-line bg-travertine p-8 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-12">
            <div>
              <p className="eyebrow text-champagne-dark">Client Sanctuary</p>
              <h1 className="mt-4 max-w-sm font-serif text-3xl uppercase leading-[1.05] tracking-[-0.025em] text-ink sm:text-4xl">
                Your personal atelier
              </h1>
              <p className="mt-4 max-w-md text-sm leading-6 text-muted-dark">
                Access your saved wishlist, track bespoke commissions, and
                manage your ring sizes and chain preferences.
              </p>
            </div>

            <figure className="relative aspect-[4/3] overflow-hidden rounded border border-line bg-cream">
              <Image
                src="/images/account-atelier.webp"
                alt="GOLDORA sunlit showroom with arched travertine display niches"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </figure>

            <ul className="space-y-3 text-sm leading-6 text-ink">
              {[
                "Atelier crafting & courier updates",
                "Saved custom engravings & sizing notes",
                "Priority invitations to private viewings",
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
                      ? "Account preview created"
                      : "Signed in · Demo preview"}
                  </p>
                </div>

                <h2
                  id="account-welcome-title"
                  className="mt-5 font-serif text-4xl leading-tight text-ink"
                >
                  Welcome, {signedInUser.name}.
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted-dark">
                  You are viewing the GOLDORA private client experience for{" "}
                  <span className="text-ink">{signedInUser.email}</span>.
                </p>

                <div className="mt-8 space-y-3 border-t border-line pt-6">
                  <Link href="/collection" className="btn btn-primary w-full">
                    <span>Explore the Collection</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/customize" className="btn btn-secondary w-full">
                    <span>Visit the Atelier</span>
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="mt-6 min-h-11 text-[0.62rem] uppercase tracking-[0.18em] text-muted-dark underline decoration-line underline-offset-4 transition-colors hover:text-ink"
                >
                  Sign out of preview
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow text-champagne-dark">Client access</p>

                <div
                  role="tablist"
                  aria-label="Account access"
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
                    className={`min-h-11 border-b-2 pb-4 text-center text-[0.65rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                      activeTab === "signin"
                        ? "border-ink text-ink"
                        : "border-transparent text-muted-dark hover:text-ink"
                    }`}
                  >
                    Sign In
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
                    className={`min-h-11 border-b-2 pb-4 text-center text-[0.65rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                      activeTab === "register"
                        ? "border-ink text-ink"
                        : "border-transparent text-muted-dark hover:text-ink"
                    }`}
                  >
                    Create Account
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
                    <h2 className="font-serif text-2xl uppercase text-ink">
                      Welcome back
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-muted-dark">
                      Sign in with your email address and password.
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
                      placeholder="Enter your password"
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
                        <span>Remember me</span>
                      </label>
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="min-h-11 text-sm text-champagne-dark underline decoration-champagne/60 underline-offset-4 transition-colors hover:text-ink"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <button type="submit" className="btn btn-primary w-full">
                      <span>Sign In</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    {notice ? (
                      <p
                        role="status"
                        className="rounded border border-line bg-cream/50 p-3 text-sm leading-6 text-champagne-dark"
                      >
                        {notice}
                      </p>
                    ) : null}

                    <p className="text-center text-[0.68rem] leading-5 text-muted-dark">
                      Frontend preview only — enter any email to explore.
                    </p>
                  </form>

                  <div className="mt-8 border-t border-line pt-6 text-center">
                    <p className="text-sm text-muted-dark">
                      New to GOLDORA?{" "}
                      <button
                        type="button"
                        onClick={() => switchTab("register", true)}
                        className="min-h-11 font-semibold text-champagne-dark underline decoration-champagne/60 underline-offset-4 transition-colors hover:text-ink"
                      >
                        Create an account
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
                    <h2 className="font-serif text-2xl uppercase text-ink">
                      Join GOLDORA
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-muted-dark">
                      Create your personal profile for seamless orders and
                      bespoke sizing.
                    </p>
                  </div>

                  <form onSubmit={handleCreateAccount} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <TextField
                        id="register-first"
                        label="First name"
                        value={firstName}
                        onChange={(event) => setFirstName(event.target.value)}
                        placeholder="Amara"
                        autoComplete="given-name"
                      />
                      <TextField
                        id="register-last"
                        label="Last name"
                        value={lastName}
                        onChange={(event) => setLastName(event.target.value)}
                        placeholder="Laurent"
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
                      label="Create password"
                      value={registerPassword}
                      onChange={(event) =>
                        setRegisterPassword(event.target.value)
                      }
                      placeholder="Minimum 6 characters"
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
                        Receive <em>The Goldora Letter</em>—new collections,
                        atelier stories, and private invitations.
                      </span>
                    </label>

                    <button type="submit" className="btn btn-primary w-full">
                      <span>Create Account</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <p className="text-center text-[0.68rem] leading-5 text-muted-dark">
                      Frontend preview only — no personal data is stored
                      externally.
                    </p>
                  </form>

                  <div className="mt-8 border-t border-line pt-6 text-center">
                    <p className="text-sm text-muted-dark">
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchTab("signin", true)}
                        className="min-h-11 font-semibold text-champagne-dark underline decoration-champagne/60 underline-offset-4 transition-colors hover:text-ink"
                      >
                        Sign in
                      </button>
                    </p>
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
