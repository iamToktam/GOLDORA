"use client";

import { useState } from "react";
import { ArrowRight, MailIcon } from "@/components/Icons";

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

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus(
      "سپاسگزاریم. این نسخه نمایشی در مرورگر است؛ پیام شما ارسال نشده است.",
    );
    form.reset();
  }

  return (
          <div
            id="inquiry"
            className="scroll-mt-24 rounded-lg border border-line bg-cream/40 p-8 sm:p-10 lg:col-span-7 lg:p-12"
          >
            <div className="mb-8">
              <p className="eyebrow text-champagne-dark">پیام به ما</p>
              <h2
                id="contact-form-heading"
                className="mt-3 font-serif text-ink section-title"
              >
                ارسال پرسش
              </h2>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="contact-name">نام و نام خانوادگی</FieldLabel>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="مریم احمدی"
                    className={`${inputClassName} mt-2.5`}
                  />
                </div>

                <div>
                  <FieldLabel htmlFor="contact-email">نشانی ایمیل</FieldLabel>
                  <div className="relative mt-2.5 flex items-center">
                    <MailIcon className="pointer-events-none absolute start-4 h-4 w-4 text-muted-dark" />
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      placeholder="you@example.com" dir="ltr"
                      className={`${inputClassName} ps-11 pe-4`}
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="contact-topic">موضوع</FieldLabel>
                  <select
                    id="contact-topic"
                    name="topic"
                    className={`${inputClassName} mt-2.5`}
                  >
                    <option>سفارش اختصاصی آتلیه</option>
                    <option>وضعیت سفارش و ارسال</option>
                    <option>نگهداری و تغییر سایز زیور</option>
                    <option>وقت خصوصی سالن</option>
                  </select>
                </div>

                <div>
                  <FieldLabel htmlFor="contact-order">
                    شماره سفارش (اختیاری)
                  </FieldLabel>
                  <input
                    id="contact-order"
                    name="order"
                    type="text"
                    placeholder="GLD-2026-0418" dir="ltr"
                    className={`${inputClassName} mt-2.5`}
                  />
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="contact-message">پیام</FieldLabel>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="جزئیات قطعه، حکاکی یا تاریخ بازدید موردنظرتان را بنویسید..."
                  className={`${inputClassName} mt-2.5 resize-y`}
                />
              </div>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-muted-dark text-[15px] sm:text-base leading-[1.9]">
                  فقط نسخه نمایشی — پیامی ارسال نمی‌شود.
                </p>
                <button
                  type="submit"
                  className="btn btn-primary shrink-0"
                >
                  <span>ارسال پیام</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {status ? (
                <p
                  role="status"
                  className="rounded border border-line bg-ivory p-4 text-champagne-dark text-[15px] sm:text-base leading-[1.9]"
                >
                  {status}
                </p>
              ) : null}
            </form>
          </div>

  );
}
