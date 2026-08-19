import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Check, AlertCircle, Upload, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { MOOTS } from "@/data/society";
import { PageHeader } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/registration")({
  head: () => ({
    meta: [
      { title: "Team Registration — Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "Register a team for the Excelsior National Moot Court Competition: team details, participants and memorial submission.",
      },
      { property: "og:title", content: "Team Registration — Lex Excelsior" },
      {
        property: "og:description",
        content: "Submit your team's entry for the Society's national rounds.",
      },
    ],
  }),
  component: Registration,
});

const schema = z.object({
  teamName: z
    .string()
    .trim()
    .min(3, "Team name must be at least 3 characters")
    .max(80),
  institution: z
    .string()
    .trim()
    .min(3, "Enter the full name of your institution")
    .max(120),
  competition: z.string().min(1, "Select a competition"),
  speakerOne: z.string().trim().min(3, "Enter the speaker's full name").max(80),
  speakerTwo: z.string().trim().min(3, "Enter the speaker's full name").max(80),
  researcher: z
    .string()
    .trim()
    .min(3, "Enter the researcher's full name")
    .max(80),
  email: z.string().trim().email("Enter a valid institutional email").max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{10,15}$/, "Enter a valid contact number"),
  memorial: z.string().trim().min(1, "Attach the memorial file"),
  notes: z
    .string()
    .trim()
    .max(500, "Please keep notes under 500 characters")
    .optional(),
  declaration: z.literal(true, {
    errorMap: () => ({ message: "You must confirm the declaration" }),
  }),
});

type FormValues = {
  teamName: string;
  institution: string;
  competition: string;
  speakerOne: string;
  speakerTwo: string;
  researcher: string;
  email: string;
  phone: string;
  memorial: string;
  notes: string;
  declaration: boolean;
};

const initial: FormValues = {
  teamName: "",
  institution: "",
  competition: MOOTS.find((m) => m.status === "upcoming")?.name ?? "",
  speakerOne: "",
  speakerTwo: "",
  researcher: "",
  email: "",
  phone: "",
  memorial: "",
  notes: "",
  declaration: false,
};

function Registration() {
  const [values, setValues] = useState<FormValues>(initial);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    const result = schema.safeParse(values);
    if (result.success) return {} as Record<string, string>;
    const map: Record<string, string> = {};
    result.error.issues.forEach((issue) => {
      const key = String(issue.path[0]);
      if (!map[key]) map[key] = issue.message;
    });
    return map;
  }, [values]);

  const set = (key: keyof FormValues, value: string | boolean) =>
    setValues((v) => ({ ...v, [key]: value }));

  const show = (key: keyof FormValues) =>
    (touched[key] || submitted) && errors[key] ? errors[key] : undefined;

  const valid = (key: keyof FormValues) =>
    (touched[key] || submitted) &&
    !errors[key] &&
    String(values[key]).length > 0;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      toast.error("Please correct the highlighted fields before submitting.");
      return;
    }
    toast.success(
      "Entry received. A provisional team code will reach you by email.",
    );
    setValues(initial);
    setTouched({});
    setSubmitted(false);
  };

  return (
    <>
      <Toaster position="bottom-right" />
      <PageHeader
        eyebrow="Entries for the 2026 Season"
        title="Team Registration"
        intro="Provisional registration closes on 20 September 2026. Entries are confirmed only on receipt of the memorial and the registration fee; a team code is issued by return email."
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
          <Reveal>
            <form onSubmit={onSubmit} noValidate className="space-y-14">
              <Fieldset legend="01 — The Team">
                <Field
                  label="Team name"
                  id="teamName"
                  placeholder="e.g. Team Grotius"
                  value={values.teamName}
                  error={show("teamName")}
                  ok={valid("teamName")}
                  onChange={(v) => set("teamName", v)}
                  onBlur={() => setTouched((t) => ({ ...t, teamName: true }))}
                />
                <Field
                  label="Institution"
                  id="institution"
                  placeholder="Full registered name of your law school"
                  value={values.institution}
                  error={show("institution")}
                  ok={valid("institution")}
                  onChange={(v) => set("institution", v)}
                  onBlur={() =>
                    setTouched((t) => ({ ...t, institution: true }))
                  }
                />
                <div className="sm:col-span-2">
                  <FieldShell
                    label="Competition"
                    id="competition"
                    error={show("competition")}
                    ok={valid("competition")}
                  >
                    <select
                      id="competition"
                      value={values.competition}
                      onChange={(e) => set("competition", e.target.value)}
                      onBlur={() =>
                        setTouched((t) => ({ ...t, competition: true }))
                      }
                      className="w-full appearance-none bg-transparent py-3.5 text-sm text-foreground outline-none"
                    >
                      {MOOTS.filter((m) => m.status === "upcoming").map((m) => (
                        <option key={m.slug} value={m.name} className="bg-card">
                          {m.name} — {m.edition}
                        </option>
                      ))}
                    </select>
                  </FieldShell>
                </div>
              </Fieldset>

              <Fieldset legend="02 — Participants">
                <Field
                  label="Speaker I"
                  id="speakerOne"
                  placeholder="Full name"
                  value={values.speakerOne}
                  error={show("speakerOne")}
                  ok={valid("speakerOne")}
                  onChange={(v) => set("speakerOne", v)}
                  onBlur={() => setTouched((t) => ({ ...t, speakerOne: true }))}
                />
                <Field
                  label="Speaker II"
                  id="speakerTwo"
                  placeholder="Full name"
                  value={values.speakerTwo}
                  error={show("speakerTwo")}
                  ok={valid("speakerTwo")}
                  onChange={(v) => set("speakerTwo", v)}
                  onBlur={() => setTouched((t) => ({ ...t, speakerTwo: true }))}
                />
                <Field
                  label="Researcher"
                  id="researcher"
                  placeholder="Full name"
                  value={values.researcher}
                  error={show("researcher")}
                  ok={valid("researcher")}
                  onChange={(v) => set("researcher", v)}
                  onBlur={() => setTouched((t) => ({ ...t, researcher: true }))}
                />
                <Field
                  label="Contact number"
                  id="phone"
                  placeholder="+91 00000 00000"
                  value={values.phone}
                  error={show("phone")}
                  ok={valid("phone")}
                  onChange={(v) => set("phone", v)}
                  onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                />
                <div className="sm:col-span-2">
                  <Field
                    label="Institutional email"
                    id="email"
                    type="email"
                    placeholder="team@institution.edu.in"
                    value={values.email}
                    error={show("email")}
                    ok={valid("email")}
                    onChange={(v) => set("email", v)}
                    onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                  />
                </div>
              </Fieldset>

              <Fieldset legend="03 — Memorial">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="memorial"
                    className={
                      "group flex cursor-pointer items-center justify-between gap-5 border border-dashed px-6 py-8 transition-colors duration-300 " +
                      (show("memorial")
                        ? "border-destructive/70"
                        : values.memorial
                          ? "border-gold/60"
                          : "border-border hover:border-gold/50")
                    }
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      <Upload className="h-5 w-5 shrink-0 text-gold/70" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm">
                          {values.memorial ||
                            "Attach memorial (PDF, max 12 MB)"}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          Both petitioner and respondent submissions in a single
                          file.
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 border border-border px-4 py-2 text-[10px] tracking-[0.24em] text-muted-foreground uppercase transition-colors group-hover:text-gold">
                      Browse
                    </span>
                    <input
                      id="memorial"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="sr-only"
                      onChange={(e) => {
                        setTouched((t) => ({ ...t, memorial: true }));
                        set("memorial", e.target.files?.[0]?.name ?? "");
                      }}
                    />
                  </label>
                  {show("memorial") ? (
                    <ErrorLine message={show("memorial")!} />
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <FieldShell
                    label="Notes to the organising committee (optional)"
                    id="notes"
                    error={show("notes")}
                    ok={false}
                  >
                    <textarea
                      id="notes"
                      rows={4}
                      value={values.notes}
                      maxLength={500}
                      placeholder="Accessibility requirements, travel constraints, accompanying faculty."
                      onChange={(e) => set("notes", e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, notes: true }))}
                      className="w-full resize-none bg-transparent py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none"
                    />
                  </FieldShell>
                </div>
              </Fieldset>

              <div>
                <label className="flex cursor-pointer items-start gap-4">
                  <input
                    type="checkbox"
                    checked={values.declaration}
                    onChange={(e) => {
                      setTouched((t) => ({ ...t, declaration: true }));
                      set("declaration", e.target.checked);
                    }}
                    className="mt-1 h-4 w-4 shrink-0 appearance-none border border-border checked:border-gold checked:bg-gold"
                  />
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    I declare that all participants are bona fide students of
                    the named institution and that the memorial submitted is the
                    team's original work, prepared without external assistance.
                  </span>
                </label>
                {show("declaration") ? (
                  <ErrorLine message={show("declaration")!} />
                ) : null}
              </div>

              <button
                type="submit"
                className="group inline-flex items-center gap-3 border border-gold bg-gold px-9 py-4 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-transparent hover:text-gold"
              >
                Submit entry
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          </Reveal>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal className="grain border border-hairline bg-card p-8">
              <p className="eyebrow">Before you begin</p>
              <ul className="mt-7 space-y-5 text-sm text-muted-foreground">
                {[
                  "Registration is per team; institutions may enter a maximum of two teams.",
                  "The memorial must be submitted in a single file, petitioner and respondent bound together.",
                  "Fees are payable only after provisional confirmation is issued.",
                  "Substitutions are permitted up to seven days before the first round.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-px w-4 shrink-0 bg-gold/70"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="rule-gold mt-9" />
              <p className="mt-8 text-xs leading-relaxed text-muted-foreground/80">
                Queries regarding eligibility should be addressed to the
                Convenor of Competitions at least seventy-two hours before the
                closing date.
              </p>
            </Reveal>
          </aside>
        </div>
      </div>
    </>
  );
}

function Fieldset({
  legend,
  children,
}: {
  legend: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="text-[11px] tracking-[0.3em] text-gold uppercase">
        {legend}
      </legend>
      <div className="mt-8 grid gap-7 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function FieldShell({
  label,
  id,
  error,
  ok,
  children,
}: {
  label: string;
  id: string;
  error?: string | undefined;
  ok: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[10px] tracking-[0.26em] text-muted-foreground uppercase"
      >
        {label}
      </label>
      <div
        className={
          "mt-2 flex items-center gap-3 border-b transition-colors duration-300 " +
          (error
            ? "border-destructive"
            : ok
              ? "border-gold/70"
              : "border-border focus-within:border-gold/70")
        }
      >
        {children}
        {ok ? <Check className="h-4 w-4 shrink-0 text-gold" /> : null}
      </div>
      {error ? <ErrorLine message={error} /> : null}
    </div>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  onBlur,
  error,
  ok,
  placeholder,
  type = "text",
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string | undefined;
  ok: boolean;
  placeholder?: string;
  type?: string;
}) {
  return (
    <FieldShell label={label} id={id} error={error} ok={ok}>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className="w-full bg-transparent py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none"
      />
    </FieldShell>
  );
}

function ErrorLine({ message }: { message: string }) {
  return (
    <p className="mt-2 flex items-center gap-2 text-xs text-destructive">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      {message}
    </p>
  );
}
