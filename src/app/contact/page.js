"use client";

import { useState } from "react";
import { ArrowRight, MailIcon } from "@/components/Icons";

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

export default function ContactPage() {
  const [status, setStatus] = useState("");

  function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus(
      "Thank you. This is a frontend demo; your inquiry has not been sent.",
    );
    form.reset();
  }

  return (
    <main className="bg-ivory">
      <section className="border-b border-line bg-travertine">
        <div className="shell py-20 text-center sm:py-24 lg:py-28">
          <p className="eyebrow text-champagne-dark">
            Client Care &amp; Concierge
          </p>
          <h1 className="mt-6 font-serif text-5xl uppercase leading-[0.95] tracking-[-0.035em] text-ink sm:text-7xl lg:text-[6.5rem]">
            Contact Us
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-dark sm:text-lg">
            Whether you are commissioning a bespoke heirloom, checking an
            order, or arranging a private showroom visit, our specialists are
            at your service.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="contact-form-heading"
        className="shell py-20 sm:py-24 lg:py-28"
      >
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div
            id="inquiry"
            className="scroll-mt-24 rounded-lg border border-line bg-cream/40 p-8 sm:p-10 lg:col-span-7 lg:p-12"
          >
            <div className="mb-8">
              <p className="eyebrow text-champagne-dark">Write to Us</p>
              <h2
                id="contact-form-heading"
                className="mt-3 font-serif text-4xl uppercase leading-none text-ink sm:text-5xl"
              >
                Send an Inquiry
              </h2>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="contact-name">Full name</FieldLabel>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Clara Vance"
                    className={`${inputClassName} mt-2.5`}
                  />
                </div>

                <div>
                  <FieldLabel htmlFor="contact-email">Email address</FieldLabel>
                  <div className="relative mt-2.5 flex items-center">
                    <MailIcon className="pointer-events-none absolute left-4 h-4 w-4 text-muted-dark" />
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      placeholder="you@example.com"
                      className={`${inputClassName} pl-11 pr-4`}
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="contact-topic">Topic</FieldLabel>
                  <select
                    id="contact-topic"
                    name="topic"
                    className={`${inputClassName} mt-2.5`}
                  >
                    <option>Bespoke Atelier Commission</option>
                    <option>Order Status &amp; Shipping</option>
                    <option>Jewelry Care &amp; Resizing</option>
                    <option>Private Showroom Appointment</option>
                  </select>
                </div>

                <div>
                  <FieldLabel htmlFor="contact-order">
                    Order number (optional)
                  </FieldLabel>
                  <input
                    id="contact-order"
                    name="order"
                    type="text"
                    placeholder="GLD-2026-0418"
                    className={`${inputClassName} mt-2.5`}
                  />
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Share details about the piece, engraving, or appointment date you have in mind..."
                  className={`${inputClassName} mt-2.5 resize-y`}
                />
              </div>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-sm leading-6 text-muted-dark">
                  Frontend demo only — no message is sent.
                </p>
                <button
                  type="submit"
                  className="btn btn-primary shrink-0"
                >
                  <span>Send message</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {status ? (
                <p
                  role="status"
                  className="rounded border border-line bg-ivory p-4 text-sm leading-6 text-champagne-dark"
                >
                  {status}
                </p>
              ) : null}
            </form>
          </div>

          <aside
            aria-label="Direct contact channels"
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <article className="rounded-lg border border-line bg-ivory p-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-2xl text-ink">
                  Client Concierge
                </h2>
                <MailIcon className="h-5 w-5 shrink-0 text-champagne-dark" />
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-dark">
                Monday – Saturday, 10:00 – 18:00 EST
              </p>
              <div className="mt-5 flex flex-col items-start text-sm leading-6 text-ink">
                <a
                  href="mailto:concierge@goldora-atelier.com"
                  className="inline-flex min-h-11 items-center break-words transition-colors hover:text-champagne-dark"
                >
                  concierge@goldora-atelier.com
                </a>
                <a
                  href="tel:+12125550184"
                  className="inline-flex min-h-11 items-center tabular-nums transition-colors hover:text-champagne-dark"
                >
                  +1 (212) 555-0184
                </a>
              </div>
            </article>

            <article className="rounded-lg border border-line bg-cream/40 p-8">
              <p className="eyebrow text-champagne-dark">By Appointment</p>
              <h2 className="mt-3 font-serif text-2xl text-ink">
                Mercer Street Atelier
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-dark">
                418 Mercer Street, Suite 3B
                <br />
                New York, NY 10013
              </p>
              <a
                href="#inquiry"
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-champagne-dark transition-colors hover:text-ink"
              >
                <span>Request private viewing</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </article>

            <article className="rounded-lg border border-line bg-ivory p-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-2xl text-ink">
                  Press &amp; Editorial
                </h2>
                <MailIcon className="h-5 w-5 shrink-0 text-champagne-dark" />
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-dark">
                For lookbook requests, sample loans, and editorial features:
              </p>
              <a
                href="mailto:press@goldora-atelier.com"
                className="mt-4 inline-flex min-h-11 items-center break-words text-sm leading-6 text-ink transition-colors hover:text-champagne-dark"
              >
                press@goldora-atelier.com
              </a>
            </article>
          </aside>
        </div>
      </section>
    </main>
  );
}
