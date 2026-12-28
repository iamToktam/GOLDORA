"use client";

import { useState } from "react";

export default function FooterNewsletter() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = form.elements.namedItem("email");

    if (!input?.value.trim()) return;

    setStatus("از آزمایش نسخه نمایشی سپاسگزاریم. هیچ ایمیلی ارسال یا ذخیره نشد.");
    form.reset();
  }

  return (
    <form
      className="mt-5 w-full text-start lg:mt-0 lg:max-w-[480px]"
      onSubmit={handleSubmit}
    >
      <label htmlFor="footer-newsletter-email" className="sr-only">
        نشانی ایمیل
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          id="footer-newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          dir="ltr"
          required
          placeholder="نشانی ایمیل خود را وارد کنید"
          aria-describedby="footer-newsletter-note"
          className="h-12 min-h-12 w-full min-w-0 rounded-lg border border-line bg-ivory px-4 text-sm text-ink placeholder:text-muted focus:border-champagne-dark focus:outline-none focus:ring-1 focus:ring-champagne-dark sm:w-auto sm:flex-1"
        />
        <button
          type="submit"
          className="h-12 rounded-lg bg-champagne-dark px-8 text-[14px] font-medium text-ivory transition-colors hover:bg-ink"
        >
          عضویت
        </button>
      </div>
      <p
        id="footer-newsletter-note"
        className="mt-2 text-[14px] leading-relaxed text-muted-dark"
      >
        پیش‌نمایش آزمایشی — ایمیلی ارسال یا ذخیره نمی‌شود.
      </p>
      <p
        className="mt-1 min-h-5 text-[14px] text-champagne-dark"
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
    </form>
  );
}
