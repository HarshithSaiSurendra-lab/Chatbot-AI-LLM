"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";

interface WaitlistFormProps {
  variant: "inline" | "full";
}

interface FormData {
  email: string;
  company?: string;
  role?: string;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

const inputBaseStyles = `
  h-12 w-full bg-[var(--bg-surface)] border border-[var(--border-default)]
  rounded-[6px] px-4 text-[var(--text-primary)] font-[var(--font-body)]
  placeholder:text-[var(--text-muted)] transition-all duration-150
  focus:border-[var(--accent-primary)] focus:outline-none
  focus:shadow-[0_0_0_3px_rgba(59,91,247,0.15)]
  disabled:opacity-50 disabled:cursor-not-allowed
`.replace(/\n/g, " ").trim();

const inputErrorStyles = "border-[var(--status-offline)]";

export function WaitlistForm({ variant }: WaitlistFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setStatus("submitting");
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Waitlist submission:", data);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex items-center justify-center py-4">
        <p
          className="text-[var(--status-healthy)] font-semibold"
          style={{ fontSize: "var(--text-h4)" }}
        >
          You&apos;re on the list &#10003;
        </p>
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
      >
        <div className="flex-1 min-w-[280px]">
          <input
            type="email"
            placeholder="Enter your work email"
            disabled={status === "submitting"}
            className={`${inputBaseStyles} ${errors.email ? inputErrorStyles : ""}`}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address",
              },
            })}
          />
          {errors.email && (
            <p className="mt-1 text-[13px] text-[var(--status-offline)]">
              {errors.email.message}
            </p>
          )}
        </div>
        <Button
          variant="primary"
          size="lg"
          loading={status === "submitting"}
          disabled={status === "submitting"}
        >
          Join the Waitlist
        </Button>
      </form>
    );
  }

  // Full variant
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 max-w-[440px] mx-auto"
    >
      <div>
        <input
          type="email"
          placeholder="Work email *"
          disabled={status === "submitting"}
          className={`${inputBaseStyles} ${errors.email ? inputErrorStyles : ""}`}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
        />
        {errors.email && (
          <p className="mt-1 text-[13px] text-[var(--status-offline)]">
            {errors.email.message}
          </p>
        )}
      </div>

      <input
        type="text"
        placeholder="Company name"
        disabled={status === "submitting"}
        className={inputBaseStyles}
        {...register("company")}
      />

      <select
        disabled={status === "submitting"}
        className={`${inputBaseStyles} appearance-none`}
        defaultValue=""
        {...register("role")}
      >
        <option value="" disabled>
          Your role
        </option>
        <option value="Engineering">Engineering</option>
        <option value="Product">Product</option>
        <option value="Executive">Executive</option>
        <option value="Other">Other</option>
      </select>

      <Button
        variant="primary"
        size="lg"
        fullWidth
        loading={status === "submitting"}
        disabled={status === "submitting"}
      >
        Join the Waitlist
      </Button>

      <p
        className="text-center text-[var(--text-muted)]"
        style={{ fontSize: "var(--text-caption)" }}
      >
        By signing up, you agree to our Privacy Policy.
      </p>
    </form>
  );
}
