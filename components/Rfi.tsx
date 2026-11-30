"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";
import { ico } from "@/components/Ext";

const SERVICE_ID = "service_u7s21h9";
const TEMPLATE_ID = "template_xqjtocw";
const PUBLIC_KEY = "S_Ih5vNRt-Hnjc9N1";
// reCAPTCHA v2 checkbox. EmailJS checks the token against the secret key
// saved in the template's settings, so the secret never ships with the site.
const RECAPTCHA_SITE_KEY = "6Lf1zDkuAAAAAFY9sbKjchhl45R4oGMgGsRYJHkc";
const RECAPTCHA_SRC =
  "https://www.google.com/recaptcha/api.js?render=explicit&onload=onRfiCaptcha";

type Status = "idle" | "sending" | "sent" | "error" | "unchecked";

type Grecaptcha = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      size: "normal" | "compact";
      callback: (token: string) => void;
      "expired-callback": () => void;
    },
  ) => number;
  reset: (id: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    onRfiCaptcha?: () => void;
  }
}

/** Contact form, laid out as a Request for Information. */
export default function Rfi({ rfiNo }: { rfiNo: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<number | null>(null);
  const token = useRef("");

  // Google's script is only fetched once the form is about to scroll into view.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const render = () => {
      if (widget.current !== null || !window.grecaptcha) return;
      widget.current = window.grecaptcha.render(el, {
        sitekey: RECAPTCHA_SITE_KEY,
        size: window.innerWidth < 400 ? "compact" : "normal",
        callback: (t) => {
          token.current = t;
          setStatus((s) => (s === "unchecked" ? "idle" : s));
        },
        "expired-callback": () => {
          token.current = "";
        },
      });
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        window.onRfiCaptcha = render;
        const s = document.createElement("script");
        s.src = RECAPTCHA_SRC;
        s.async = true;
        document.head.appendChild(s);
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Honeypot: real people never see this field.
    if (data.get("company")) {
      setStatus("sent");
      return;
    }
    if (!token.current) {
      setStatus("unchecked");
      return;
    }
    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          message: String(data.get("message") ?? ""),
          "g-recaptcha-response": token.current,
        },
        PUBLIC_KEY,
      );
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
    // A token is good for one send.
    token.current = "";
    if (widget.current !== null) window.grecaptcha?.reset(widget.current);
  }

  return (
    <form className="rfi__form" onSubmit={onSubmit}>
      <div className="rfi__row">
        <div className="rfi__field">
          <span>RFI no.</span>
          <div className="rfi__static">{rfiNo}</div>
        </div>
        <div className="rfi__field">
          <span>To</span>
          <div className="rfi__static">D. Ridley-Smith</div>
        </div>
      </div>
      <div className="rfi__row">
        <label className="rfi__field">
          <span>From</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
          />
        </label>
        <label className="rfi__field">
          <span>Reply to</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="rfi__field">
        <span>Question, scope or offer</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="What are you building?"
        />
      </label>
      <input
        name="company"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        style={{
          position: "absolute",
          left: "-9999px",
          width: 1,
          height: 1,
          opacity: 0,
        }}
      />
      <div className="rfi__field">
        <span>Verification</span>
        <div className="rfi__captcha" ref={box} />
      </div>
      <div className="rfi__send">
        <span className="tag" role="status">
          {status === "idle" && "Goes straight to my inbox."}
          {status === "unchecked" && (
            <span className="red">Tick the verification box first.</span>
          )}
          {status === "sending" && "Transmitting…"}
          {status === "sent" && (
            <span className="yl" style={{ backgroundSize: "100% 62%" }}>
              Received. I will reply by email.
            </span>
          )}
          {status === "error" && (
            <span className="red">
              That did not send. Email me directly instead.
            </span>
          )}
        </span>
        <button className="btn" type="submit" disabled={status === "sending"}>
          Transmit
          <Send {...ico} className="ico ico--after" />
        </button>
      </div>
    </form>
  );
}
