"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { calcCartTotals } from "@/entities/cart/lib/calc-cart";
import { products } from "@/entities/product/config/products";
import { formatPrice } from "@/shared/lib/format";
import { useCartStore } from "@/shared/store/cart-store";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { RadioGroup } from "@/shared/ui/radio-group";

const checkoutSchema = z.object({
  email: z.string().email("Enter a valid email"),
  firstName: z.string().min(2, "Required"),
  lastName: z.string().min(2, "Required"),
  address: z.string().min(5, "Required"),
  city: z.string().min(2, "Required"),
  postalCode: z.string().min(3, "Required"),
  country: z.string().min(2, "Required"),
  deliveryMethod: z.enum(["standard", "express"]),
  paymentMethod: z.enum(["card", "paypal"])
});

type CheckoutInput = z.infer<typeof checkoutSchema>;

export const CheckoutPageClient = () => {
  const lines = useCartStore((state) => state.lines);
  const productMap = new Map(products.map((product) => [product.id, product]));
  const totals = calcCartTotals(lines, productMap);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful }
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      address: "",
      city: "",
      postalCode: "",
      country: "",
      deliveryMethod: "standard",
      paymentMethod: "card"
    }
  });

  const deliveryMethod = watch("deliveryMethod");
  const paymentMethod = watch("paymentMethod");

  const onSubmit = async (_values: CheckoutInput) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 rounded-xl border border-border bg-card/40 p-5 md:p-6">
        <section className="space-y-4">
          <p className="editorial-kicker">Contact</p>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" {...register("email")} />
            {errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}
          </div>
        </section>

        <section className="space-y-4">
          <p className="editorial-kicker">Shipping Address</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" {...register("firstName")} />
              {errors.firstName ? <p className="text-xs text-destructive">{errors.firstName.message}</p> : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" {...register("lastName")} />
              {errors.lastName ? <p className="text-xs text-destructive">{errors.lastName.message}</p> : null}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" {...register("address")} />
            {errors.address ? <p className="text-xs text-destructive">{errors.address.message}</p> : null}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" {...register("city")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="postalCode">Postal Code</Label>
              <Input id="postalCode" {...register("postalCode")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input id="country" {...register("country")} />
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <p className="editorial-kicker">Delivery Method</p>
          <RadioGroup
            name="deliveryMethod"
            value={deliveryMethod}
            onChange={(value) => setValue("deliveryMethod", value as "standard" | "express")}
            options={[
              { value: "standard", label: "Standard (2-4 days)" },
              { value: "express", label: "Express (1-2 days)" }
            ]}
          />
        </section>

        <section className="space-y-4">
          <p className="editorial-kicker">Payment</p>
          <RadioGroup
            name="paymentMethod"
            value={paymentMethod}
            onChange={(value) => setValue("paymentMethod", value as "card" | "paypal")}
            options={[
              { value: "card", label: "Card (UI stub)" },
              { value: "paypal", label: "PayPal (UI stub)" }
            ]}
          />
        </section>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Processing" : "Place Order"}
        </Button>
        {isSubmitSuccessful ? (
          <p className="text-xs text-primary">Order submitted in frontend mock mode.</p>
        ) : null}
      </form>

      <aside className="h-fit rounded-xl border border-border bg-card/40 p-5">
        <p className="editorial-kicker">Order Summary</p>
        <div className="mt-4 space-y-3 text-sm">
          {lines.map((line) => {
            const product = productMap.get(line.productId);
            if (!product) return null;
            return (
              <div key={`${line.productId}-${line.size}-${line.color}`} className="flex justify-between gap-3">
                <span className="text-muted-foreground">
                  {product.name} x{line.quantity}
                </span>
                <span>{formatPrice(product.price * line.quantity, "USD")}</span>
              </div>
            );
          })}

          <div className="border-t border-border pt-3">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatPrice(totals.subtotal, "USD")}</span>
            </div>
            <div className="mt-1 flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>{totals.shipping === 0 ? "Free" : formatPrice(totals.shipping, "USD")}</span>
            </div>
            <div className="mt-1 flex justify-between text-muted-foreground">
              <span>Tax</span>
              <span>{formatPrice(totals.tax, "USD")}</span>
            </div>
            <div className="mt-2 flex justify-between font-semibold text-foreground">
              <span>Total</span>
              <span>{formatPrice(totals.total, "USD")}</span>
            </div>
          </div>
        </div>
      </aside>
    </section>
  );
};