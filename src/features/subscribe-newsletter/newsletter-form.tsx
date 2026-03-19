"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email")
});

type NewsletterInput = z.infer<typeof newsletterSchema>;

export const NewsletterForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: ""
    }
  });

  const onSubmit = (_input: NewsletterInput) => {
    reset({ email: "" });
  };

  return (
    <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input {...register("email")} placeholder="email@domain.com" aria-label="Email" />
        <Button type="submit">Join The List</Button>
      </div>
      {errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}
      {isSubmitSuccessful ? (
        <p className="text-xs text-primary">Subscribed. You will receive next drop access updates.</p>
      ) : null}
    </form>
  );
};