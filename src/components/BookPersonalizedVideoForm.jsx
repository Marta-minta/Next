import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Gift,
  Lock,
  Send,
  Sparkles,
  Star,
  Unlock,
  User,
} from "lucide-react";

const BASE_PRICE = 79;
const BUSINESS_PRICE = 149;
const MAX_CHARS = 500;

const initialFormState = {
  forWho: "self",
  recipientName: "",
  occasion: "Birthday",
  usage: "personal",
  instructions: "",
  isPublic: false,
};

const stepLabels = ["Details", "Payment"];

export default function BookPersonalizedVideoForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  const price = formData.usage === "business" ? BUSINESS_PRICE : BASE_PRICE;
  const remainingChars = MAX_CHARS - formData.instructions.length;

  const isStepOneValid = useMemo(() => {
    return (
      formData.recipientName.trim().length > 1 &&
      formData.instructions.trim().length >= 20
    );
  }, [formData.instructions, formData.recipientName]);

  const handleChange = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleNext = () => {
    const nextErrors = {};

    if (!formData.recipientName.trim()) {
      nextErrors.recipientName = "Please add the recipient's name.";
    }

    if (formData.instructions.trim().length < 20) {
      nextErrors.instructions = "Please add at least 20 characters.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setStep(2);
    }
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 rounded-3xl bg-white/80 p-6 shadow-xl backdrop-blur sm:p-10">
      <header className="flex flex-col gap-3">
        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">
          <Sparkles className="h-4 w-4" />
          Book a Personalized Video
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          Make someone&apos;s day with a custom celebrity shoutout
        </h2>
        <p className="text-sm text-slate-500 sm:text-base">
          Share the details, set visibility, and lock in your request in minutes.
        </p>
      </header>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
            <User className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Step {step} of 2
            </p>
            <p className="text-sm text-slate-500">
              {stepLabels[step - 1]} information
            </p>
          </div>
        </div>
        <div className="flex w-full gap-2 sm:w-auto">
          {stepLabels.map((label, index) => (
            <div
              key={label}
              className={`flex-1 rounded-full px-3 py-2 text-center text-xs font-semibold sm:flex-none sm:text-sm ${
                step === index + 1
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-base font-semibold text-slate-900">
                Who is this for?
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { value: "self", label: "Myself" },
                  { value: "someone", label: "Someone else" },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium transition ${
                      formData.forWho === option.value
                        ? "border-purple-500 bg-purple-50 text-purple-700"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    <span>{option.label}</span>
                    <input
                      type="radio"
                      name="forWho"
                      value={option.value}
                      checked={formData.forWho === option.value}
                      onChange={handleChange("forWho")}
                      className="sr-only"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    placeholder="Taylor Smith"
                    value={formData.recipientName}
                    onChange={handleChange("recipientName")}
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none focus:border-purple-500"
                  />
                  {errors.recipientName ? (
                    <p className="mt-2 text-xs text-rose-500">
                      {errors.recipientName}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Occasion
                  </label>
                  <select
                    value={formData.occasion}
                    onChange={handleChange("occasion")}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-purple-500"
                  >
                    <option>Birthday</option>
                    <option>Roast</option>
                    <option>Pep Talk</option>
                    <option>Congratulations</option>
                    <option>Just Because</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700">
                  Instructions for the Celeb
                </label>
                <span
                  className={`text-xs font-semibold ${
                    remainingChars < 50 ? "text-rose-500" : "text-slate-400"
                  }`}
                >
                  {remainingChars} characters left
                </span>
              </div>
              <textarea
                value={formData.instructions}
                onChange={handleChange("instructions")}
                maxLength={MAX_CHARS}
                rows={5}
                placeholder="Share the vibe, inside jokes, and must-say details..."
                className="mt-3 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none focus:border-purple-500"
              />
              {errors.instructions ? (
                <p className="mt-2 text-xs text-rose-500">
                  {errors.instructions}
                </p>
              ) : null}
            </div>
          </div>

          <aside className="flex flex-col gap-4">
            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-purple-900 p-5 text-white shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Star className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-white/70">Available talent</p>
                  <p className="text-lg font-semibold">Ava Rivera</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-white/80">
                <BadgeCheck className="h-4 w-4" />
                Verified creator · 4.9 rating
              </div>
              <div className="mt-6 flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-white/70">
                    Starting at
                  </p>
                  <p className="text-3xl font-semibold">${price}</p>
                </div>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                  48h delivery
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h4 className="text-sm font-semibold text-slate-700">
                Usage & visibility
              </h4>
              <div className="mt-4 flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-600">
                    Video usage
                  </label>
                  <div className="mt-2 flex flex-col gap-2">
                    {["personal", "business"].map((value) => (
                      <label
                        key={value}
                        className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium ${
                          formData.usage === value
                            ? "border-purple-500 bg-purple-50 text-purple-700"
                            : "border-slate-200 text-slate-600"
                        }`}
                      >
                        <span>
                          {value === "personal" ? "Personal Use" : "Business Use"}
                        </span>
                        <input
                          type="radio"
                          name="usage"
                          value={value}
                          checked={formData.usage === value}
                          onChange={handleChange("usage")}
                          className="sr-only"
                        />
                      </label>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    Business use includes brand mentions and paid campaigns.
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">
                      Make video public
                    </p>
                    <p className="text-xs text-slate-400">
                      Allow this request to appear on the creator profile.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        isPublic: !prev.isPublic,
                      }))
                    }
                    className={`flex h-8 w-14 items-center rounded-full p-1 transition ${
                      formData.isPublic ? "bg-emerald-500" : "bg-slate-200"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-700 transition ${
                        formData.isPublic ? "translate-x-6" : "translate-x-0"
                      }`}
                    >
                      {formData.isPublic ? (
                        <Unlock className="h-3.5 w-3.5" />
                      ) : (
                        <Lock className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
              <Gift className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total due today</p>
              <p className="text-2xl font-semibold text-slate-900">${price}</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {step === 2 ? (
              <button
                type="button"
                onClick={handleBack}
                className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600"
              >
                Back
              </button>
            ) : null}
            {step === 1 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!isStepOneValid}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition ${
                  isStepOneValid
                    ? "bg-slate-900 hover:bg-slate-800"
                    : "cursor-not-allowed bg-slate-300"
                }`}
              >
                Continue
                <Send className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-200 hover:bg-purple-700"
              >
                Book Now · ${price}
                <Send className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </form>
    </section>
  );
}
