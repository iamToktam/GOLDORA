"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckIcon } from "@/components/Icons";

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("signin");
  const [signedInUser, setSignedInUser] = useState(null);

  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");

  function handleSignIn(event) {
    event.preventDefault();
    const displayName = signInEmail.split("@")[0] || "Guest";
    setSignedInUser({
      name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
      email: signInEmail,
      mode: "signin",
    });
  }

  function handleCreateAccount(event) {
    event.preventDefault();
    const fullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(" ");
    setSignedInUser({
      name: fullName || "Member",
      email: registerEmail,
      mode: "register",
    });
  }

  function handleSignOut() {
    setSignedInUser(null);
    setSignInPassword("");
    setRegisterPassword("");
  }

  return (
    <main className="bg-ivory">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-[1520px] lg:grid-cols-2">
        {/* Left: Editorial Portrait */}
        <div className="relative min-h-[380px] overflow-hidden bg-sand lg:min-h-full">
          <Image
            src="/images/campaign-portrait.webp"
            alt="GOLDORA editorial portrait wearing layered gold necklaces"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-ivory sm:p-12 lg:p-16">
            <p className="eyebrow text-ivory/80">GOLDORA · Private Client</p>
            <h1 className="mt-4 max-w-md font-serif text-4xl leading-[0.98] tracking-[-0.03em] text-ivory sm:text-5xl">
              Your personal archive, in gold.
            </h1>
            <p className="mt-4 max-w-sm text-xs leading-6 text-ivory/85 sm:text-sm">
              Save bespoke designs, revisit favorite silhouettes, and manage
              your atelier appointments in one place.
            </p>
          </div>
        </div>

        {/* Right: Minimal Sign In / Create Account Forms */}
        <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-20 lg:py-24">
          <div className="mx-auto w-full max-w-md">
            {signedInUser ? (
              <div className="border border-line bg-cream/45 p-8 sm:p-10">
                <div className="flex items-center gap-3 text-champagne-dark">
                  <CheckIcon className="h-5 w-5" />
                  <p className="eyebrow">
                    {signedInUser.mode === "register"
                      ? "Account preview created"
                      : "Signed in · Demo preview"}
                  </p>
                </div>

                <h2 className="mt-5 font-serif text-4xl leading-tight text-ink">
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
                  className="mt-6 text-[0.62rem] uppercase tracking-[0.18em] text-muted-dark underline decoration-line underline-offset-4 transition-colors hover:text-ink"
                >
                  Sign out of preview
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow text-champagne-dark">Client access</p>

                {/* Minimal Tabs */}
                <div
                  role="tablist"
                  aria-label="Account options"
                  className="mt-6 grid grid-cols-2 border-b border-line"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "signin"}
                    onClick={() => setActiveTab("signin")}
                    className={`border-b-2 pb-4 text-left font-serif text-2xl transition-colors ${
                      activeTab === "signin"
                        ? "border-ink text-ink"
                        : "border-transparent text-muted hover:text-ink"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "register"}
                    onClick={() => setActiveTab("register")}
                    className={`border-b-2 pb-4 text-left font-serif text-2xl transition-colors ${
                      activeTab === "register"
                        ? "border-ink text-ink"
                        : "border-transparent text-muted hover:text-ink"
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                {activeTab === "signin" ? (
                  <form onSubmit={handleSignIn} className="mt-8 space-y-6">
                    <div>
                      <label
                        htmlFor="signin-email"
                        className="block text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-dark"
                      >
                        Email Address
                      </label>
                      <input
                        id="signin-email"
                        type="email"
                        required
                        value={signInEmail}
                        onChange={(e) => setSignInEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2.5 min-h-12 w-full border border-line bg-ivory px-4 py-3 text-sm text-ink focus:border-champagne"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="signin-password"
                        className="block text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-dark"
                      >
                        Password
                      </label>
                      <input
                        id="signin-password"
                        type="password"
                        required
                        value={signInPassword}
                        onChange={(e) => setSignInPassword(e.target.value)}
                        placeholder="••••••••"
                        className="mt-2.5 min-h-12 w-full border border-line bg-ivory px-4 py-3 text-sm text-ink focus:border-champagne"
                      />
                    </div>

                    <button type="submit" className="btn btn-primary w-full">
                      <span>Sign In</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <p className="text-center text-[0.68rem] text-muted-dark">
                      Frontend preview only — enter any email to explore.
                    </p>
                  </form>
                ) : (
                  <form onSubmit={handleCreateAccount} className="mt-8 space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="register-first"
                          className="block text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-dark"
                        >
                          First Name
                        </label>
                        <input
                          id="register-first"
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="Amara"
                          className="mt-2.5 min-h-12 w-full border border-line bg-ivory px-4 py-3 text-sm text-ink focus:border-champagne"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="register-last"
                          className="block text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-dark"
                        >
                          Last Name
                        </label>
                        <input
                          id="register-last"
                          type="text"
                          required
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Laurent"
                          className="mt-2.5 min-h-12 w-full border border-line bg-ivory px-4 py-3 text-sm text-ink focus:border-champagne"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="register-email"
                        className="block text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-dark"
                      >
                        Email Address
                      </label>
                      <input
                        id="register-email"
                        type="email"
                        required
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2.5 min-h-12 w-full border border-line bg-ivory px-4 py-3 text-sm text-ink focus:border-champagne"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="register-password"
                        className="block text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted-dark"
                      >
                        Password
                      </label>
                      <input
                        id="register-password"
                        type="password"
                        required
                        minLength={6}
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        placeholder="Minimum 6 characters"
                        className="mt-2.5 min-h-12 w-full border border-line bg-ivory px-4 py-3 text-sm text-ink focus:border-champagne"
                      />
                    </div>

                    <button type="submit" className="btn btn-primary w-full">
                      <span>Create Account</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <p className="text-center text-[0.68rem] text-muted-dark">
                      Frontend preview only — no personal data is stored externally.
                    </p>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}