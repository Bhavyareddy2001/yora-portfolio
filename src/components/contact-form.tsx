
"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactForm() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        service: "Brand Identity",
        details: "",
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!form.name.trim() || !form.email.trim() || !form.details.trim()) {
            return;
        }

        setSubmitted(true);
    };

    const inputClass =
        "w-full border-b border-white/20 bg-transparent py-4 text-sm text-ivory outline-none transition-colors placeholder:text-stone/50 focus:border-gold";

    if (submitted) {
        return (
            <div className="border border-gold/30 bg-white/[0.02] p-8 md:p-12">
                <p className="font-serif text-3xl text-ivory">
                    Thank you for reaching out.
                </p>
                <p className="mt-3 text-sm text-stone">
                    Your project enquiry has been recorded in this preview.
                </p>
                <button
                    onClick={() => {
                        setForm({
                            name: "",
                            email: "",
                            service: "Brand Identity",
                            details: "",
                        });
                        setSubmitted(false);
                    }}
                    className="mt-6 text-xs uppercase tracking-[0.2em] text-gold"
                >
                    Send another enquiry
                </button>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="border border-white/10 bg-white/[0.02] p-6 md:p-10"
        >
            <div className="mb-12">
                <p className="eyebrow mb-4 text-gold">
                    PROJECT ENQUIRY — 01
                </p>

                <h2 className="max-w-xl font-serif text-3xl font-light leading-tight text-ivory md:text-5xl">
                    Every great idea starts with a
                    <span className="italic text-gold"> conversation.</span>
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone">
                    Tell us what you're imagining. Share a few details and let's bring your vision to life.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-stone">
                        Your name *
                    </span>
                    <input
                        required
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={inputClass}
                    />
                </label>

                <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-stone">
                        Email address *
                    </span>
                    <input
                        required
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputClass}
                    />
                </label>
            </div>

            <label className="mt-8 block">
                <span className="text-[10px] uppercase tracking-[0.2em] text-stone">
                    Service required
                </span>
                <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none !bg-[#080808] text-ivory`}
                    style={{ colorScheme: "dark" }}
                >
                    <option className="bg-[#171512] text-[#F4F0E8]">
                        Brand Identity
                    </option>
                    <option className="bg-[#171512] text-[#F4F0E8]">
                        Graphic Design
                    </option>
                    <option className="bg-[#171512] text-[#F4F0E8]">
                        UI/UX Design
                    </option>
                    <option className="bg-[#171512] text-[#F4F0E8]">
                        Digital Experiences
                    </option>
                    <option className="bg-[#171512] text-[#F4F0E8]">
                        Other
                    </option>
                </select>
            </label>

            <label className="mt-8 block">
                <span className="text-[10px] uppercase tracking-[0.2em] text-stone">
                    Project details *
                </span>
                <textarea
                    required
                    name="details"
                    value={form.details}
                    onChange={handleChange}
                    placeholder="Tell us a little about your idea..."
                    rows={4}
                    className={`${inputClass} resize-none`}
                />
            </label>

            <button
                type="submit"
                className="group mt-10 inline-flex items-center gap-4 rounded-full bg-gold px-8 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-ivory"
            >
                Send enquiry
                <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
            </button>
        </form>
    );
}
